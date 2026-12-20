"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useAnimate, type AnimationSequence } from "motion/react";

const OTP_LENGTH = 4;

export function OTPVerification() {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [scope, animate] = useAnimate();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const isComplete = otp.every((digit) => digit !== "");

  useEffect(() => {
    if (!isComplete || !scope.current) {
      return;
    }

    const sequence: AnimationSequence = [
      [
        ".otp-content",
        { opacity: 0, y: 12, filter: "blur(6px)" },
        { duration: 0.2 },
      ],
      [
        scope.current,
        {
          width: "6rem",
          height: "6rem",
          borderRadius: "9999px",
          padding: "0rem",
        },
        { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      ],
      [
        ".check-icon",
        { opacity: 1, scale: 1 },
        { duration: 0.2 },
      ],
    ];

    void animate(sequence);
  }, [animate, isComplete, scope]);

  const handleChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const digit = event.target.value.replace(/\D/g, "").slice(-1);

    setOtp((currentOtp) => {
      const nextOtp = [...currentOtp];
      nextOtp[index] = digit;
      return nextOtp;
    });

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div
      ref={scope}
      className={`relative flex h-56 w-full max-w-96 items-center justify-center overflow-hidden rounded-[2rem] border p-4 shadow-sm transition-colors duration-500 sm:p-7 ${isComplete ? "bg-emerald-100 dark:bg-emerald-950" : "bg-card text-card-foreground"}`}
    >
      <div className="otp-content w-full">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-medium">Verify your account</h2>
            <p className="text-sm font-medium text-muted-foreground">
              Enter the verification code sent to your email.
            </p>
          </div>

          <div className="flex gap-2">
            {otp.map((digit, index) => (
              <div
                key={index}
                className="flex flex-1 items-center justify-center rounded-2xl bg-muted p-1.5 sm:p-2"
              >
                <input
                  ref={(element) => {
                    inputRefs.current[index] = element;
                  }}
                  type="text"
                  aria-label={`Digit ${index + 1}`}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => handleChange(index, event)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  className="h-20 w-full min-w-0 rounded-xl bg-background dark:bg-neutral-700 text-center text-3xl font-bold text-foreground placeholder:text-muted-foreground focus:outline-2 focus:outline-foreground"
                  placeholder="0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Check
        size={56}
        strokeWidth={3.5}
        className="check-icon pointer-events-none absolute scale-75 text-emerald-700 dark:text-emerald-400 opacity-0"
      />
    </div>
  );
}
