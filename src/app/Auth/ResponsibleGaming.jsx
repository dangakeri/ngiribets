import MoveBack from "../../components/MoveBack";

export default function ResponsibleGambling() {
  return (
    <div className="bg-gradient-to-b from-[#0e0e0e] to-[#151515]">
      <MoveBack />
      <div className="text-white min-h-screen pb-10 pt-4 px-4">
        <div className="max-w-4xl mx-auto bg-[#1c1c1c] p-8 rounded-2xl shadow-xl border border-[#2b2b2b]">
          <h1 className="text-3xl font-bold text-primary mb-6">
            Responsible Gambling Policy
          </h1>

          <div className="space-y-6 text-sm md:text-base leading-relaxed text-gray-300">
            <p>
              Gambling should be fun, not a burden. We encourage informed
              choices and offer tools to help manage your betting behavior.
            </p>

            <h2 className="text-lg font-semibold text-primary">
              Tips to Stay in Control
            </h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Only gamble what you can afford to lose.</li>
              <li>Set Deposit Limits to control spending.</li>
              <li>Don’t chase losses or gamble while upset.</li>
              <li>Take breaks and track your activity.</li>
              <li>Balance gambling with other hobbies.</li>
            </ul>

            <h2 className="text-lg font-semibold text-primary">
              Self-Assessment Questions
            </h2>
            <p>If you answer “yes” to multiple of these, you may need help:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Do you chase losses?</li>
              <li>Do you hide or lie about your gambling?</li>
              <li>Do you gamble until your money runs out?</li>
              <li>Has gambling affected your relationships?</li>
            </ul>

            <h2 className="text-lg font-semibold text-primary">Your Options</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong>Self-Exclusion:</strong> Temporarily or permanently
                disable your account by emailing{" "}
                <a
                  href="mailto:support@ngiribets.com"
                  className="text-primary underline"
                >
                  support@ngiribets.com
                </a>
                .
              </li>
              <li>
                <strong>Account Closure:</strong> Close your account formally by
                writing to us. Ensure you withdraw all funds first.
              </li>
            </ul>

            <h2 className="text-lg font-semibold text-primary">
              Preventing Underage Gambling
            </h2>
            <p>
              It’s illegal for under-18s to gamble. We verify all accounts and
              ask customers to secure their credentials. Use child protection
              software and avoid “Save Password” options.
            </p>

            <h2 className="text-lg font-semibold text-primary">
              Responsible Advertising
            </h2>
            <p>
              Our promotions include “18+ only” disclaimers and warnings that
              gambling may be addictive.
            </p>

            <h2 className="text-lg font-semibold text-primary">Need Help?</h2>
            <p>
              Contact our customer support at{" "}
              <a
                href="mailto:support@ngiribets.com"
                className="text-primary underline"
              >
                support@ngiribets.com
              </a>{" "}
              — we’re here to help you play safe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
