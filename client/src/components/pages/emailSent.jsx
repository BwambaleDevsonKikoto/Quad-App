import React, { useEffect } from "react";
import PageWrapper from "../sharedUi/pageWrapper";
import GridCenter from "../sharedUi/gridCenter";
import { ActionBtn } from "../sharedUi/buttons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function EmailSent() {
  const [countdown, setCountDown] = useState(30);
  const handleCountDown = () => {
    const counterDown = setInterval(() => setCountDown(countdown - 1), 1000);
    if (countdown <= 0) {
      return clearInterval(counterDown);
    }
  };
  const navigate = useNavigate();
  useEffect(() => handleCountDown(), [countdown]);
  return (
    <PageWrapper isBack={false}>
      <GridCenter>
        <div className=" flex justify-center items-center w-full">
          <img src="/states/success.svg" className="size-40" alt="" />
        </div>
        <h2 className="text-center text-2xl">Email sent successfully</h2>
        <p className="text-center text-lg">
          Check your email client for email message containing the reset
          password link to reset your password.After reseting your password will
          automatically be redirected to your dashboard and logged in.
        </p>

        <p className="text-center text-lg">
          Email will expire in ten (10) minutes.
        </p>
      </GridCenter>
      <GridCenter>
        <h2 className="text-center text-2xl">Did not receive email?</h2>
        <p className="text-center text-xl mb-2">
          Try again in 00:{`${countdown}`.padEnd(2, "0")}
        </p>
        {countdown <= 0 && (
          <div className="flex justify-center items-center">
            <ActionBtn
              onClick={() => navigate("/forgot-password")}
              text="Resend email "
            />
          </div>
        )}
      </GridCenter>
    </PageWrapper>
  );
}

export default EmailSent;
