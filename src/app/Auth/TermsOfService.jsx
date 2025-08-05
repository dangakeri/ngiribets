import MoveBack from "../../components/MoveBack";

export default function TermsAndConditions() {
  return (
    <div className="bg-gradient-to-b from-[#0e0e0e] to-[#151515]">
      <MoveBack />
      <div className=" text-white min-h-screen pb-10 pt-4 px-4">
        <div className="max-w-4xl mx-auto bg-[#1c1c1c] p-8 rounded-2xl shadow-xl border border-[#2b2b2b]">
          <h1 className="text-3xl font-bold text-primary mb-6">
            Terms and Conditions
          </h1>
          <div className="space-y-6 text-sm md:text-base leading-relaxed text-gray-300">
            <p>
              <strong className="text-white">1. Introduction:</strong> By
              accessing NgiriBets, you agree to these Terms. If you do not
              agree, do not use our services.
            </p>
            <p>
              <strong className="text-white">2. Eligibility:</strong> You must
              be 18+ or of legal gambling age. We may request age verification.
            </p>
            <p>
              <strong className="text-white">3. Account Registration:</strong>{" "}
              Provide accurate info. You’re responsible for your credentials.
            </p>
            <p>
              <strong className="text-white">4. Betting & Games:</strong> Use
              our sportsbook and virtual games responsibly. Bets can be voided
              for violations.
            </p>
            <p>
              <strong className="text-white">5. Responsible Gambling:</strong>{" "}
              We offer self-exclusion, deposit limits, and tools to help you
              stay in control.
            </p>
            <p>
              <strong className="text-white">6. Privacy:</strong> See our
              Privacy Policy for data handling.
            </p>
            <p>
              <strong className="text-white">7. Intellectual Property:</strong>{" "}
              You may not copy or use our content without permission.
            </p>
            <p>
              <strong className="text-white">8. Game Logic:</strong> RNG is used
              for fairness. We reserve the right to cancel bets in case of
              errors.
            </p>
            <p>
              <strong className="text-white">9. Deposits & Withdrawals:</strong>{" "}
              KYC and same-account rules apply. Fees may be applied.
            </p>
            <p>
              <strong className="text-white">10. Changes:</strong> Terms may be
              updated. Continued use means acceptance.
            </p>
            <p>
              <strong className="text-white">11. Fraud:</strong> Cheating, bots,
              and manipulation are prohibited and penalized.
            </p>
            <p>
              <strong className="text-white">12. Governing Law:</strong> Kenyan
              law applies.
            </p>
            <p>
              <strong className="text-white">Contact:</strong>{" "}
              <a
                href="mailto:support@ngiribets.com"
                className="text-primary underline"
              >
                support@ngiribets.com
              </a>
            </p>
            <p>
              <strong className="text-white">Acknowledgment:</strong> Using our
              services implies full agreement with these terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
