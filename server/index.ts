import express from "express";
import cors from "cors";
import morgan from "morgan";
import { createProxyMiddleware, responseInterceptor } from "http-proxy-middleware";

const app = express();
const port = 3001;

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Helper function to calculate ISO week number
function getISOWeek(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

// Analytics handler function (reused by both endpoints)
async function handleAnalyticsRequest(req: express.Request, res: express.Response) {
  try {
    // Handle both "From"/"To" and "from"/"to" parameter names
    const fromParam = (req.query.From || req.query.from) as string;
    const toParam = (req.query.To || req.query.to) as string;

    if (!fromParam || !toParam) {
      return res.status(400).json({
        error: "Missing required query parameters: From and To (ISO 8601 datetime format)"
      });
    }

    // Parse and validate date parameters
    const fromDate = new Date(fromParam);
    const toDate = new Date(toParam);

    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
      return res.status(400).json({
        error: "Invalid date format. Use ISO 8601 format (e.g., 2024-01-01T00:00:00Z)"
      });
    }

    if (fromDate > toDate) {
      return res.status(400).json({
        error: "From date must be before To date"
      });
    }

    // Fetch completed interviews from the staging API
    const token = req.headers.authorization;
    const headers: Record<string, string> = {
      "Accept": "application/json",
    };
    if (token) {
      headers["Authorization"] = token;
    }

    // Fetch paginated interview data to find completed sessions
    let allCompletedInterviews: any[] = [];
    let pageNumber = 1;
    const pageSize = 50;
    let hasMore = true;

    while (hasMore) {
      try {
        const interviewUrl = `https://skillgo.africa/staging/api/interviews?pageNumber=${pageNumber}&pageSize=${pageSize}`;
        const response = await fetch(interviewUrl, { headers });

        if (!response.ok) {
          console.error(`Failed to fetch interviews page ${pageNumber}: ${response.status}`);
          break;
        }

        const data = await response.json();
        const interviews = Array.isArray(data) ? data : (data?.data || data?.interviews || []);

        if (!interviews || interviews.length === 0) {
          hasMore = false;
          break;
        }

        // Filter for completed interviews within date range
        const completedInRange = interviews.filter((interview: any) => {
          if (!interview.isCompleted && interview.isCompleted !== true) {
            return false;
          }

          // Check if completion date is within range
          const completedDate = interview.completedDate || interview.dateCompleted || interview.createdDate;
          if (!completedDate) return false;

          const completed = new Date(completedDate);
          return completed >= fromDate && completed <= toDate;
        });

        allCompletedInterviews.push(...completedInRange);
        pageNumber++;

        // Stop if we got fewer results than requested (last page)
        if (interviews.length < pageSize) {
          hasMore = false;
        }
      } catch (error) {
        console.error(`Error fetching interviews page ${pageNumber}:`, error);
        break;
      }
    }

    // Aggregate data by day, week, and month
    const dailyMap = new Map<string, number>();
    const weeklyMap = new Map<string, number>();
    const monthlyMap = new Map<string, number>();

    allCompletedInterviews.forEach((interview: any) => {
      const dateStr = interview.completedDate || interview.dateCompleted || interview.createdDate;
      if (!dateStr) return;

      const date = new Date(dateStr);

      // Daily: YYYY-MM-DD
      const dailyKey = date.toISOString().split('T')[0];
      dailyMap.set(dailyKey, (dailyMap.get(dailyKey) || 0) + 1);

      // Weekly: YYYY-Www (ISO week)
      const weekNumber = getISOWeek(date);
      const year = date.getFullYear();
      const weeklyKey = `${year}-W${String(weekNumber).padStart(2, '0')}`;
      weeklyMap.set(weeklyKey, (weeklyMap.get(weeklyKey) || 0) + 1);

      // Monthly: YYYY-MM
      const monthlyKey = date.toISOString().slice(0, 7);
      monthlyMap.set(monthlyKey, (monthlyMap.get(monthlyKey) || 0) + 1);
    });

    // Convert maps to sorted arrays
    const daily = Array.from(dailyMap.entries())
      .map(([period, count]) => ({ period, count }))
      .sort((a, b) => a.period.localeCompare(b.period));

    const weekly = Array.from(weeklyMap.entries())
      .map(([period, count]) => ({ period, count }))
      .sort((a, b) => a.period.localeCompare(b.period));

    const monthly = Array.from(monthlyMap.entries())
      .map(([period, count]) => ({ period, count }))
      .sort((a, b) => a.period.localeCompare(b.period));

    const total = allCompletedInterviews.length;

    res.json({
      daily,
      weekly,
      monthly,
      total,
      from: fromParam,
      to: toParam,
      recordsProcessed: allCompletedInterviews.length
    });
  } catch (error) {
    console.error("Analytics endpoint error:", error);
    res.status(500).json({
      error: "Failed to generate analytics",
      message: error instanceof Error ? error.message : String(error)
    });
  }
}

// Register analytics endpoint at both paths for flexibility
app.get("/api/analytics", handleAnalyticsRequest);
app.get("/api/analytics/sessions", handleAnalyticsRequest);

// Education levels endpoint
app.get("/api/users/education-levels", (req, res) => {
  const educationLevels = [
    {
      "label": "Certificate",
      "value": "certificate"
    },
    {
      "label": "Diploma",
      "value": "diploma"
    },
    {
      "label": "Degree",
      "value": "degree"
    },
    {
      "label": "Masters",
      "value": "masters"
    },
    {
      "label": "PhD",
      "value": "phd"
    }
  ];
  res.json(educationLevels);
});

// Proxy for the standard API (proxies all other /api/* requests)
app.use(
  "/api",
  createProxyMiddleware({
    target: "https://skillgo.africa/staging/api",
    changeOrigin: true,
    pathRewrite: {
      "^/api": "", // Remove /api prefix when forwarding to staging/api
    },
    secure: false,
    logger: console,
    onProxyReq: (proxyReq, req, res) => {
      // Ensure Authorization header is forwarded
      if (req.headers.authorization) {
        console.log("[Proxy] Forwarding Authorization header");
        proxyReq.setHeader('Authorization', req.headers.authorization);
      }
      console.log(`[Proxy] Target URL: https://skillgo.africa/staging/api${req.url}`);
    },
    onProxyRes: (proxyRes, req, res) => {
      // Log response status
      console.log(`[Proxy Response] Status: ${proxyRes.statusCode} for ${req.url}`);
    },
    onError: (err, req, res) => {
      console.error("[Proxy Error]", err.message);
      res.status(500).json({ error: err.message });
    },
  })
);

// Basic error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

app.listen(port, () => {
  console.log(`Admin support server running at http://localhost:${port}`);
});
