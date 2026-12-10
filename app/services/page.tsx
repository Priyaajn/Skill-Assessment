
"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";

import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

export default function ServicesPage() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);

  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Employee and employer screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");

  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  // Handle login
  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);

    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  // Employee registration completed
  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
  };

  // Employer registration completed
  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
  };

  // Continue to employee assessment
  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  // Continue to employer profile
  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050e2d]">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/homepage/1.png"
          alt="SkillKwiz background"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 pt-24">
        <div className="container mx-auto max-w-5xl px-4">

          {/* Login */}
          {!isLoggedIn ? (
            <div className="mx-auto max-w-md rounded-lg bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 p-8 backdrop-blur-sm">
              <LoginForm onLogin={handleLogin} />
            </div>
          ) : (
            <>
              {/* Employee Back Button */}
              {userType === "employee" &&
                employeeScreen === "assessment" && (
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("registration")}
                    className="mb-4 text-white transition hover:text-[#f6c648]"
                    aria-label="Back to registration"
                  >
                    <ChevronLeft className="h-8 w-8" />
                  </button>
                )}

              {/* Employee Flow */}
              {userType === "employee" ? (
                <div className="rounded-lg bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 p-8 backdrop-blur-sm">
                  {employeeRegistrationSuccess ? (
                    <SuccessMessage
                      title="Thank You!"
                      message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                      buttonText="Continue to Assessment"
                      onContinue={continueToEmployeeAssessment}
                    />
                  ) : employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {/* Employer Success Popup */}
                  {employerRegistrationSuccess ? (
                    <SuccessMessage
                      title="Thank You!"
                      message="Your employer account has been created successfully. You can now access all employer features."
                      buttonText="Continue to Profile"
                      onContinue={continueToEmployerProfile}
                    />
                  ) : employerScreen === "registration" ? (
                    /* Employer Registration */
                    <div className="rounded-lg bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 p-8 backdrop-blur-sm">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation */}
                      <div className="mb-4 rounded-lg bg-[#b8bdc7]">
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("profile")}
                            className={`rounded-lg px-4 py-3 text-center font-medium text-white ${
                              employerScreen === "profile"
                                ? "bg-[#2d5184]"
                                : ""
                            }`}
                          >
                            Profile
                          </button>

                          <button
                            type="button"
                            onClick={() => setEmployerScreen("assessment")}
                            className={`rounded-lg px-4 py-3 text-center font-medium text-white ${
                              employerScreen === "assessment"
                                ? "bg-[#2d5184]"
                                : ""
                            }`}
                          >
                            Assessment Request
                          </button>

                          <button
                            type="button"
                            onClick={() => setEmployerScreen("candidates")}
                            className={`rounded-lg px-4 py-3 text-center font-medium text-white ${
                              employerScreen === "candidates"
                                ? "bg-[#2d5184]"
                                : ""
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      {/* Employer Content */}
                      <div className="rounded-lg bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 p-8 backdrop-blur-sm">
                        {employerScreen === "profile" && (
                          <EmployerProfile />
                        )}

                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}

                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
