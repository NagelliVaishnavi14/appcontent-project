import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "/components/ui/card";
import { Button } from "/components/ui/button";
import { Label } from "/components/ui/label";
import { RadioGroup, RadioGroupItem } from "/components/ui/radio-group";
import { Shield, Upload, CheckCircle } from "lucide-react";

export function ProfilePage() {
  const [riskProfile, setRiskProfile] = useState<string>("moderate");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem("userProfile") || "{}");
    if (profile.riskProfile) {
      setRiskProfile(profile.riskProfile);
    }
  }, []);

  const handleSave = () => {
    const profile = {
      riskProfile,
      kycStatus: "unverified",
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem("userProfile", JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Profile Settings</h1>
        <p className="text-slate-500">Manage your risk tolerance and account details.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-indigo-600" />
              Risk Profile
            </CardTitle>
            <CardDescription>
              Select your investment risk tolerance to help us recommend suitable strategies.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup value={riskProfile} onValueChange={setRiskProfile}>
              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <RadioGroupItem value="conservative" id="conservative" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="conservative" className="font-medium text-slate-900 cursor-pointer">
                    Conservative
                  </Label>
                  <p className="text-sm text-slate-500 mt-1">
                    Focus on capital preservation. Lower risk, lower potential returns.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <RadioGroupItem value="moderate" id="moderate" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="moderate" className="font-medium text-slate-900 cursor-pointer">
                    Moderate
                  </Label>
                  <p className="text-sm text-slate-500 mt-1">
                    Balanced approach with mix of growth and stability.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer">
                <RadioGroupItem value="aggressive" id="aggressive" className="mt-1" />
                <div className="flex-1">
                  <Label htmlFor="aggressive" className="font-medium text-slate-900 cursor-pointer">
                    Aggressive
                  </Label>
                  <p className="text-sm text-slate-500 mt-1">
                    Maximum growth potential with higher risk tolerance.
                  </p>
                </div>
              </div>
            </RadioGroup>

            <div className="flex items-center gap-2">
              <Button onClick={handleSave} className="flex-1">
                {saved ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Saved
                  </>
                ) : (
                  "Save Profile"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader>
            <CardTitle>Verification</CardTitle>
            <CardDescription>
              Complete KYC to unlock higher deposit limits and advanced features.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Upload className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium text-amber-900">Identity Verification</p>
                  <p className="text-sm text-amber-700">Status: Pending</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Upload
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
                  <Upload className="h-5 w-5 text-slate-500" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Address Proof</p>
                  <p className="text-sm text-slate-500">Status: Not Started</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Upload
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}