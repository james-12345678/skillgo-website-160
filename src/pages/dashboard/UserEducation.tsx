import { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";
import { Plus, Loader2, Check } from "lucide-react";

interface EducationFormData {
  educationLevel: string;
  startDate: string;
  endDate: string;
  school: string;
  fieldOfStudy: string;
}

interface EducationLevel {
  label: string;
  value: string;
}

const UserEducation = forwardRef((props, ref) => {
  const [showDialog, setShowDialog] = useState(false);
  const [educationLevels, setEducationLevels] = useState<EducationLevel[]>([]);
  const [loadingLevels, setLoadingLevels] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<EducationFormData>({
    educationLevel: "",
    startDate: "",
    endDate: "",
    school: "",
    fieldOfStudy: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchEducationLevels();
  }, []);

  const fetchEducationLevels = async () => {
    try {
      const response = await fetch("https://skillgo.africa/staging/api/users/education-levels", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        const levels = Array.isArray(data) ? data : data.data || [];
        setEducationLevels(levels);
      } else {
        console.error("[fetchEducationLevels] Error:", response.status, response.statusText);
      }
    } catch (error) {
      console.error("[fetchEducationLevels] Exception:", error);
    } finally {
      setLoadingLevels(false);
    }
  };

  useImperativeHandle(ref, () => ({
    triggerAdd: handleAddClick
  }));

  const handleAddClick = () => {
    setFormData({
      educationLevel: "",
      startDate: "",
      endDate: "",
      school: "",
      fieldOfStudy: "",
    });
    setShowDialog(true);
  };

  const handleSave = async () => {
    if (!formData.educationLevel || !formData.startDate || !formData.endDate || !formData.school || !formData.fieldOfStudy) {
      toast({
        title: "Required Fields",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        educationLevel: formData.educationLevel,
        startDate: formData.startDate,
        endDate: formData.endDate,
        School: formData.school,
        FieldOfStudy: formData.fieldOfStudy,
      };

      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch("/api/users/education/add-education", {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setIsSuccess(true);
        toast({
          title: "Success!",
          description: "Education record added successfully.",
        });

        setTimeout(() => {
          setShowDialog(false);
          setIsSuccess(false);
          setFormData({
            educationLevel: "",
            startDate: "",
            endDate: "",
            school: "",
            fieldOfStudy: "",
          });
        }, 2000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          throw new Error("Please sign in to add education.");
        }
        throw new Error(errorData.message || "Failed to add education. Please try again later.");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="py-8 text-center space-y-4 animate-in fade-in zoom-in duration-300">
        <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
          <Check className="h-6 w-6 text-green-600" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-900">Successfully Added!</h3>
          <p className="text-slate-600">
            Your education record has been saved.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="text-center py-12 bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-xl">
        <p className="text-slate-400 font-medium mb-4">No education records yet</p>
        <Button
          onClick={handleAddClick}
          className="bg-logo-blue hover:bg-logo-blue/90"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Your First Education
        </Button>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Education</DialogTitle>
            <DialogDescription>
              Add a new education record
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="level">Education Level *</Label>
              <Select
                value={formData.educationLevel}
                onValueChange={(value) =>
                  setFormData({ ...formData, educationLevel: value })
                }
                disabled={isSubmitting}
              >
                <SelectTrigger id="level">
                  <SelectValue placeholder="Select education level" />
                </SelectTrigger>
                <SelectContent>
                  {educationLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="school">School/University *</Label>
              <Input
                id="school"
                placeholder="Enter school or university name"
                value={formData.school}
                onChange={(e) =>
                  setFormData({ ...formData, school: e.target.value })
                }
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="field">Field of Study *</Label>
              <Input
                id="field"
                placeholder="e.g., Computer Science"
                value={formData.fieldOfStudy}
                onChange={(e) =>
                  setFormData({ ...formData, fieldOfStudy: e.target.value })
                }
                disabled={isSubmitting}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                  disabled={isSubmitting}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date *</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowDialog(false)}
                className="flex-1"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSubmitting}
                className="flex-1 bg-logo-blue hover:bg-logo-blue/90"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Adding...
                  </>
                ) : (
                  "Add"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
});

export default UserEducation;
