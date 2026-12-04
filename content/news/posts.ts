import type { NewsPost } from "./types"

/**
 * File-based Stybl news posts. Add a new object here to publish.
 * Rendered at /news and /news/[slug].
 */
export const newsPosts: NewsPost[] = [
  {
    slug: "should-we-trust-cryptography",
    title: "Should we still trust cryptography?",
    dek: "Anthropic’s lattice research and a wave of U.S. agency statements put a familiar question back on the table—without declaring today’s encryption broken.",
    publishedAt: "2026-12-04",
    tags: ["cryptography", "security", "post-quantum", "stablecoins", "infrastructure"],
    author: "STYBL",
    sources: [
      {
        label: "NIST statement (Dec 3, 2026)",
        url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security",
      },
      {
        label: "CISA / ONCD / NSA joint statement (Dec 2, 2026)",
        url: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities",
      },
      {
        label: "NSA PQC transition advisory (Dec 2, 2026)",
        url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/",
      },
      {
        label: "BBC coverage of Anthropic lattice findings",
        url: "https://www.bbc.com/news/articles/c6y80vl349zko",
      },
    ],
    body: [
      "Stablecoins, payment rails, and on-chain settlement all rest on the same quiet assumption: that the cryptography under the stack still holds. This week that assumption got a public stress test—not because someone found a usable break in production systems, but because frontier AI research and U.S. agencies chose to say the quiet part out loud.",
      "On November 30, Anthropic published theoretical papers on lattice cryptography—the math behind NIST’s post-quantum standards ML-KEM and ML-DSA. The company said an unreleased Claude model helped surface an algorithm that, in theory, solves some of those structured-lattice problems on quantum computers asymptotically faster than previously known methods. Critically, Anthropic also said the result does not have practical, real-world consequences for today’s security systems: at real-world key sizes the method remains dramatically slower than existing attacks, and attempts to extend it into a workable threat against widely deployed schemes failed.",
      "That framing matters. Anthropic still called ML-KEM and ML-DSA two of the strongest public-key algorithms available. At the same time, it said the findings lower long-term confidence in structured lattices—a “limited signal,” in the company’s words, that further weaknesses could emerge later. Other papers in the same release, Anthropic said, raised confidence in unstructured lattices. The work was shared in draft with outside cryptographers and the U.S. government before publication.",
      "By December 2–3, the official response was coordinated and unusually blunt. In a joint statement, the Office of the National Cyber Director, NSA, and CISA said frontier “super intelligence” models have demonstrated the ability to solve some previously unsolved mathematics problems with real implications for cryptographic systems. Their current assessment: recent advances do not present an immediate and widespread threat to cryptography now in use—but industry and government still need to upgrade digital infrastructure with urgency.",
      "NIST followed on December 3. After assessing Anthropic’s reported results, NIST said it remains confident in the security of its post-quantum cryptography standards. It also urged organizations to accelerate planned PQC transitions, especially for high-risk and critical systems, and said it will soon publish a more aggressive deprecation timeline for quantum-vulnerable algorithms. NSA separately advised National Security Systems owners and vendors to move immediately toward post-quantum cryptography, citing frontier SI disclosures alongside the longer-running quantum computing risk and the familiar “harvest now, decrypt later” problem.",
      "So should we trust cryptography? The useful answer is narrower than the headline. Trust the public process more than any single algorithm: open standards, independent review, responsible disclosure, and systems designed to swap primitives when evidence changes. Blind faith in “unbreakable” math was never the right posture for money rails. Cryptographic agility was.",
      "For stablecoin and crypto infrastructure teams, the near-term lesson is operational, not existential. Keep migrating away from classical public-key schemes that quantum and advanced analytic tools will eventually pressure. Prefer hybrid and agile designs that can rotate algorithms without rewriting the product. Treat long-lived encrypted archives and firmware roots of trust as first-class migration work, not backlog trivia. And read the week’s statements carefully: agencies are not saying the vault is open; they are saying the locksmiths need to move faster.",
      "Cryptography earns trust the same way markets do—by surviving scrutiny. This week’s news is scrutiny. It is not a reason to abandon encryption. It is a reason to keep upgrading it.",
    ],
  },
]
