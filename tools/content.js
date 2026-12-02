// Site content: practice areas and blog articles.
// Edit here, then run `node tools/build.js` to regenerate the HTML pages.

const ICONS = {
  shield: '<path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z"/>',
  scales: '<path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0L7 7Zm10 0-3 7a3 3 0 0 0 6 0l-3-7ZM8 21h8"/>',
  land: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
  family: '<circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 21v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M14 14h3a5 5 0 0 1 5 5v2"/>',
  deed: '<path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-10-1 12-5 16-10 16M4 21c3-5 6-8 10-10"/>',
};

const practice = [
  {
    slug: 'criminal-law',
    title: 'Criminal Law',
    icon: ICONS.shield,
    short: 'Bail and anticipatory bail, quashing petitions, criminal trials, appeals and revisions before the High Court and Sessions Courts.',
    intro: [
      'A criminal case affects liberty, reputation and family all at once. Timely and careful legal action at the earliest stage — often before or immediately after an FIR — can change the course of the entire matter.',
      'Adv. Irfan Ahmad Khan has represented accused persons and complainants for over two decades before the Hon’ble High Court at Lucknow and the Sessions and Magistrate Courts, in matters under the Bharatiya Nyaya Sanhita (BNS), the Bharatiya Nagarik Suraksha Sanhita (BNSS) and special statutes, as well as pending cases under the former IPC and CrPC.',
    ],
    services: [
      ['Bail & Anticipatory Bail', 'Regular bail before Magistrate and Sessions Courts, bail applications and anticipatory bail before the High Court.'],
      ['Quashing of FIR / Proceedings', 'Petitions before the High Court to quash FIRs, charge-sheets and summoning orders where no offence is made out or the parties have settled.'],
      ['Criminal Trials', 'Defence and prosecution in Sessions and Magistrate trials — framing of charge, cross-examination, final arguments.'],
      ['Appeals & Revisions', 'Criminal appeals against conviction or acquittal, and revisions against interlocutory orders.'],
      ['Complaint Cases', 'Drafting and pursuing private complaints, including cheque bounce cases under Section 138 of the Negotiable Instruments Act.'],
      ['Matrimonial Criminal Matters', 'Representation in dowry and cruelty cases, domestic violence proceedings and related mediation.'],
    ],
    faqs: [
      ['What should I do if an FIR has been lodged against me?', 'Do not panic and do not ignore it. Obtain a copy of the FIR and consult an advocate promptly. Depending on the facts, remedies may include anticipatory bail, a petition for quashing, or preparing for regular bail.'],
      ['Is anticipatory bail available in Uttar Pradesh?', 'Yes. Anticipatory bail is available in Uttar Pradesh and is now governed by Section 482 of the BNSS (earlier Section 438 CrPC). It may be sought from the Sessions Court or the High Court.'],
      ['Can a criminal case be closed if the parties settle?', 'Compoundable offences can be settled before the trial court. For certain non-compoundable offences arising out of private disputes, the High Court may quash proceedings on the basis of a genuine settlement.'],
    ],
    related: ['anticipatory-bail-in-uttar-pradesh'],
  },
  {
    slug: 'civil-law',
    title: 'Civil Law',
    icon: ICONS.scales,
    short: 'Civil suits, injunctions, recovery, specific performance, contractual disputes, execution proceedings and civil appeals.',
    intro: [
      'Civil disputes — over property, money or contracts — require patience, accurate pleadings and a clear strategy. A well-drafted plaint or written statement often decides the direction of the entire case.',
      'Oudh Legal Associate handles civil litigation at every level, from suits in the Civil Courts of Lucknow and surrounding districts to first and second appeals, revisions and writ petitions before the High Court.',
    ],
    services: [
      ['Civil Suits', 'Suits for declaration, possession, partition, cancellation of documents and permanent injunction.'],
      ['Injunctions & Interim Relief', 'Urgent temporary injunctions to protect property and rights while the suit is pending.'],
      ['Recovery of Money', 'Suits for recovery, summary suits and related proceedings for unpaid dues.'],
      ['Specific Performance', 'Enforcement of agreements to sell and other contracts.'],
      ['Execution Proceedings', 'Executing decrees so that judgments translate into actual relief.'],
      ['Appeals & Writs', 'First and second appeals, civil revisions and writ petitions before the High Court.'],
    ],
    faqs: [
      ['How long does a civil suit take?', 'It depends on the court, the nature of the dispute and the conduct of the parties. Interim relief such as an injunction can often be obtained much sooner than the final decree.'],
      ['Is there a time limit for filing a civil case?', 'Yes. The Limitation Act, 1963 prescribes time limits for different kinds of suits and appeals. Delay can defeat an otherwise valid claim, so legal advice should be taken early.'],
      ['Can a dispute be settled without a full trial?', 'Yes. Courts encourage mediation, Lok Adalat settlements and compromise decrees at any stage.'],
    ],
    related: ['will-vs-gift-deed'],
  },
  {
    slug: 'revenue-matters',
    title: 'Revenue Matters',
    icon: ICONS.land,
    short: 'Land and revenue disputes, partition, mutation proceedings and matters before Revenue Courts, Tehsil and the Board of Revenue.',
    intro: [
      'Agricultural land and revenue records in Uttar Pradesh are governed by the U.P. Revenue Code, 2006. Errors in the Khatauni, disputed mutations or partition of joint holdings are common sources of long disputes within families and between neighbours.',
      'The practice regularly appears before Tehsildars, SDMs, Collectors, Commissioners and the Board of Revenue, and in writ petitions before the High Court arising out of revenue orders.',
    ],
    services: [
      ['Mutation (Dakhil-Kharij)', 'Recording of names in revenue records after sale, inheritance or gift, and objections to wrongful mutation.'],
      ['Partition of Agricultural Land', 'Division suits for joint holdings among co-tenure holders.'],
      ['Correction of Records', 'Correction of errors in the Khatauni and other revenue records.'],
      ['Demarcation & Boundary Disputes', 'Proceedings for measurement and demarcation of land.'],
      ['Declaratory Suits', 'Suits for declaration of rights in agricultural land before Revenue Courts.'],
      ['Revenue Appeals & Revisions', 'Appeals before the Commissioner and Board of Revenue, and writ petitions before the High Court.'],
    ],
    faqs: [
      ['What is mutation and why is it important?', 'Mutation is the updating of revenue records to show the new owner after a sale, gift or inheritance. It does not by itself create title, but it is essential for paying revenue, obtaining loans and avoiding later disputes.'],
      ['How do I correct a mistake in the Khatauni?', 'An application can be filed before the appropriate revenue officer under the U.P. Revenue Code, 2006, supported by documents. Contested corrections proceed as a case with notice to the affected parties.'],
    ],
    related: ['sale-deed-registration-in-up'],
  },
  {
    slug: 'family-law',
    title: 'Family Law',
    icon: ICONS.family,
    short: 'Divorce, marriage registration, maintenance, child custody and domestic violence matters, handled with sensitivity.',
    intro: [
      'Family disputes are deeply personal. Our approach is to give honest advice, explore settlement wherever it is in the client’s interest, and litigate firmly when it is not — always with discretion and confidentiality.',
      'The practice handles matrimonial matters under the Hindu Marriage Act, the Special Marriage Act, Muslim personal law and allied statutes before the Family Courts and the High Court.',
    ],
    services: [
      ['Divorce', 'Contested divorce and divorce by mutual consent, including settlement of alimony and custody terms.'],
      ['Marriage Registration', 'Registration of marriages in Uttar Pradesh, including court marriages under the Special Marriage Act.'],
      ['Maintenance', 'Claims and defence of maintenance for spouses, children and parents.'],
      ['Child Custody & Guardianship', 'Custody, visitation rights and guardianship petitions.'],
      ['Domestic Violence', 'Proceedings under the Protection of Women from Domestic Violence Act, 2005.'],
      ['Restitution & Judicial Separation', 'Petitions for restitution of conjugal rights and judicial separation.'],
    ],
    faqs: [
      ['How long does a mutual consent divorce take?', 'Under Section 13B of the Hindu Marriage Act there is ordinarily a six-month period between the first and second motion. The Supreme Court has held that this period can be waived in appropriate cases.'],
      ['Is marriage registration compulsory in Uttar Pradesh?', 'The U.P. Marriage Registration Rules, 2017 provide for registration of marriages. Registration is strongly advisable as it is the simplest proof of marriage for passports, visas, bank and property matters.'],
    ],
    related: ['mutual-consent-divorce-guide'],
  },
  {
    slug: 'property-rera',
    title: 'Property & RERA',
    icon: ICONS.deed,
    short: 'Sale deeds, gift deeds, wills, registration, mutation, title verification and RERA complaints against builders.',
    intro: [
      'Property is usually a family’s largest asset. Careful title verification, correct drafting and proper registration prevent most property disputes before they start.',
      'From drafting and registering conveyance documents to representing homebuyers before U.P. RERA, Oudh Legal Associate offers complete property legal services in Lucknow.',
    ],
    services: [
      ['Sale Deed & Registration', 'Drafting, stamp duty guidance and registration of sale deeds at the Sub-Registrar office.'],
      ['Gift Deed', 'Drafting and registration of gift deeds for transfer of property within the family.'],
      ['Will', 'Drafting of wills, optional registration, and probate or succession proceedings.'],
      ['Mutation', 'Mutation of property in municipal and revenue records after transfer or inheritance.'],
      ['Title Verification', 'Search of records and legal opinion on title before purchase or loan.'],
      ['RERA Complaints', 'Complaints before U.P. RERA for delayed possession, refund, interest and defects against builders.'],
    ],
    faqs: [
      ['Does a Will need to be registered?', 'No, registration of a Will is optional. However, it must be in writing, signed by the testator and attested by two witnesses. Registration adds a strong layer of proof.'],
      ['Must a gift deed be registered?', 'Yes. A gift of immovable property must be made by a registered instrument under Section 123 of the Transfer of Property Act, 1882.'],
      ['What can I do if my builder has delayed possession?', 'Under the Real Estate (Regulation and Development) Act, 2016 you may file a complaint before U.P. RERA seeking either refund with interest or interest for the period of delay.'],
    ],
    related: ['sale-deed-registration-in-up', 'will-vs-gift-deed', 'rera-complaint-against-builder'],
  },
  {
    slug: 'pollution-environment',
    title: 'Pollution & Environment',
    icon: ICONS.leaf,
    short: 'Air and noise pollution complaints, environmental protection and compliance matters.',
    intro: [
      'Clean air and freedom from excessive noise are part of the right to life under Article 21 of the Constitution. Yet residents frequently face pollution from industries, construction, generators and loudspeakers.',
      'The practice assists residents, associations and businesses with complaints, compliance and litigation under the Air Act, the Environment (Protection) Act and the Noise Pollution Rules, before authorities, the High Court and the National Green Tribunal.',
    ],
    services: [
      ['Air Pollution', 'Complaints against polluting units and activities under the Air (Prevention and Control of Pollution) Act, 1981.'],
      ['Noise Pollution', 'Action against loudspeakers, DJs, generators and other noise sources under the Noise Pollution (Regulation and Control) Rules, 2000.'],
      ['Environmental Protection', 'Matters under the Environment (Protection) Act, 1986, including illegal construction and dumping.'],
      ['Public Interest Litigation', 'PILs before the High Court on environmental issues affecting the public.'],
      ['NGT Proceedings', 'Applications and appeals before the National Green Tribunal.'],
      ['Compliance Advice', 'Guidance to businesses on consents, pollution control board requirements and notices.'],
    ],
    faqs: [
      ['Can loudspeakers be used at night?', 'Under the Noise Pollution Rules, 2000, loudspeakers and public address systems are generally not permitted between 10 p.m. and 6 a.m., except in closed premises such as auditoriums and halls, subject to limited exemptions notified by the State.'],
      ['Where can I complain about pollution?', 'Complaints may be made to the police (for noise), the U.P. Pollution Control Board, and the district administration. If authorities fail to act, a petition may be filed before the High Court or the NGT.'],
    ],
    related: ['noise-pollution-your-rights'],
  },
];

const articles = [
  {
    slug: 'anticipatory-bail-in-uttar-pradesh',
    title: 'Anticipatory Bail in Uttar Pradesh: What You Should Know',
    date: '2026-11-18',
    category: 'Criminal Law',
    excerpt: 'If you fear arrest in a non-bailable case, anticipatory bail may protect you. Here is how it works in Uttar Pradesh under the new BNSS.',
    body: `
<p>Anticipatory bail is a direction that a person be released on bail <em>if</em> arrested. It is meant to protect people from arrest in cases where the accusation may be false, exaggerated or motivated, while ensuring they cooperate with the investigation.</p>
<h2>The law today</h2>
<p>From 1 July 2024, criminal procedure in India is governed by the <strong>Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)</strong>. Anticipatory bail is now provided under <strong>Section 482 BNSS</strong>, which corresponds to the old Section 438 of the CrPC. Cases registered before that date may continue to be governed by the old Code.</p>
<p>Uttar Pradesh had omitted the anticipatory bail provision in 1976; it was restored in the State in 2019. Today, a person in Uttar Pradesh may apply for anticipatory bail before the <strong>Sessions Court</strong> or the <strong>High Court</strong>.</p>
<h2>When should you apply?</h2>
<ul>
<li>When an FIR has been registered and you reasonably apprehend arrest for a non-bailable offence.</li>
<li>When a complaint is pending and there is a real risk of an FIR or arrest.</li>
<li>When you have received notice or summons and the circumstances suggest arrest is likely.</li>
</ul>
<h2>What the court considers</h2>
<p>Courts generally weigh the nature and gravity of the accusation, the antecedents of the applicant, the possibility of the applicant fleeing from justice, and whether the accusation appears to have been made with the object of injuring or humiliating the applicant.</p>
<h2>Common conditions</h2>
<p>If anticipatory bail is granted, the court may impose conditions such as making yourself available for questioning, not threatening witnesses, and not leaving India without permission. Breach of conditions can lead to cancellation.</p>
<h2>Practical tips</h2>
<ul>
<li>Obtain a copy of the FIR and any documents in your favour (agreements, messages, medical records).</li>
<li>Do not delay — an application made promptly is viewed more favourably.</li>
<li>Be truthful with your advocate about all facts, including earlier cases.</li>
</ul>
<p>Every case turns on its own facts. If you are facing a criminal case, consult an advocate at the earliest.</p>`,
  },
  {
    slug: 'sale-deed-registration-in-up',
    title: 'Sale Deed Registration in Uttar Pradesh: A Step-by-Step Guide',
    date: '2026-10-29',
    category: 'Property & RERA',
    excerpt: 'Buying property in Lucknow? From title verification to mutation, here are the steps to register a sale deed safely.',
    body: `
<p>A sale of immovable property worth one hundred rupees or more must be made by a <strong>registered instrument</strong> under the Transfer of Property Act, 1882 and the Registration Act, 1908. In Uttar Pradesh, registration is handled by the Sub-Registrar’s office under the Stamp and Registration Department, with many steps now available online through the IGRS U.P. portal.</p>
<h2>Step 1: Verify the title</h2>
<p>Before paying any money, verify that the seller actually owns the property and has the right to sell it. This includes checking previous sale deeds (the chain of title), revenue or municipal records, any pending litigation, mortgages or bank charges, and approvals for the building or layout.</p>
<h2>Step 2: Agreement to sell (if needed)</h2>
<p>Where payment is staggered, an agreement to sell records the price, payment schedule and timelines. It should be drafted carefully, as disputes often arise at this stage.</p>
<h2>Step 3: Calculate and pay stamp duty</h2>
<p>Stamp duty is payable on the market value of the property as per the circle rate fixed by the District Collector, or the actual sale price if higher. Concessions may apply in certain cases, such as for women purchasers. Rates change from time to time, so check the current position before payment. Stamp duty is paid through e-stamp.</p>
<h2>Step 4: Draft the sale deed</h2>
<p>The sale deed should correctly describe the property (boundaries, area, khasra or house number), the consideration and mode of payment, and the covenants of the seller regarding title.</p>
<h2>Step 5: Registration at the Sub-Registrar office</h2>
<ul>
<li>Upload details and book an appointment on the IGRS portal.</li>
<li>Buyer, seller and two witnesses appear with original identity documents and photographs.</li>
<li>Biometric verification and photographs are taken, and the deed is registered.</li>
</ul>
<h2>Step 6: Mutation</h2>
<p>Registration transfers ownership, but you must also get your name recorded in the revenue records (for agricultural land, under the U.P. Revenue Code, 2006) or in the municipal records (for urban property). This is called <strong>mutation</strong> or dakhil-kharij, and it should not be neglected.</p>
<p>A careful lawyer at each of these stages can save you years of litigation later.</p>`,
  },
  {
    slug: 'mutual-consent-divorce-guide',
    title: 'Divorce by Mutual Consent: Process, Timeline and Documents',
    date: '2026-09-22',
    category: 'Family Law',
    excerpt: 'When both spouses agree to separate, mutual consent divorce is the quickest and most dignified route. Here is how it works.',
    body: `
<p>When a marriage has broken down and both spouses agree to end it, <strong>divorce by mutual consent</strong> allows them to do so without allegations and long trials. It is generally faster, less expensive and less stressful for everyone, including children.</p>
<h2>The legal basis</h2>
<ul>
<li><strong>Hindu Marriage Act, 1955 – Section 13B</strong> (applies to Hindus, Sikhs, Jains and Buddhists)</li>
<li><strong>Special Marriage Act, 1954 – Section 28</strong> (for marriages under that Act, including inter-faith marriages)</li>
</ul>
<p>Muslim, Christian and Parsi spouses are governed by their own personal laws and statutes, which provide different procedures.</p>
<h2>Basic requirements under Section 13B</h2>
<ul>
<li>The spouses have been living separately for at least <strong>one year</strong>.</li>
<li>They have not been able to live together.</li>
<li>They have mutually agreed that the marriage should be dissolved.</li>
</ul>
<h2>The process</h2>
<p><strong>First motion:</strong> A joint petition is filed in the Family Court, and both spouses record their statements.</p>
<p><strong>Cooling-off period:</strong> The law ordinarily requires a gap of six months before the second motion. In <em>Amardeep Singh v. Harveen Kaur</em> (2017), the Supreme Court held that this period is not mandatory and may be waived by the court in suitable cases, for example where the parties have already been separated for a long time and all issues are settled.</p>
<p><strong>Second motion:</strong> Both spouses confirm their consent, and the court grants a decree of divorce.</p>
<h2>Settle everything in writing</h2>
<p>The terms of settlement should clearly cover permanent alimony, return of stridhan and belongings, child custody and visitation, and withdrawal of any pending cases. A clear settlement prevents disputes after the decree.</p>
<h2>Documents usually required</h2>
<ul>
<li>Marriage certificate or proof of marriage, and wedding photographs</li>
<li>Address and identity proof of both spouses</li>
<li>Proof of separate residence</li>
<li>Details of income and assets, and the settlement terms</li>
</ul>`,
  },
  {
    slug: 'will-vs-gift-deed',
    title: 'Will or Gift Deed? Choosing the Right Way to Pass On Property',
    date: '2026-08-14',
    category: 'Property & RERA',
    excerpt: 'Both a Will and a gift deed transfer property to loved ones — but they work very differently. Understand the difference before you decide.',
    body: `
<p>Many families want to make sure property passes smoothly to children or other relatives. The two most common instruments are a <strong>Will</strong> and a <strong>gift deed</strong>. Choosing the wrong one can cause unintended consequences.</p>
<h2>When does the transfer take effect?</h2>
<p>A <strong>Will</strong> takes effect only after the death of the person making it (the testator). Until then, the testator remains the full owner.</p>
<p>A <strong>gift deed</strong> transfers ownership immediately, during the lifetime of the donor, once it is executed, registered and accepted by the recipient.</p>
<h2>Can it be changed?</h2>
<p>A Will can be changed or revoked any number of times during the testator’s lifetime; the last valid Will prevails. A gift, once complete, generally cannot be revoked, except in limited circumstances provided by law or agreed in the deed itself.</p>
<h2>Formalities</h2>
<ul>
<li><strong>Will:</strong> Must be in writing, signed by the testator and attested by at least two witnesses (Section 63, Indian Succession Act, 1925). Registration is optional, but advisable.</li>
<li><strong>Gift deed:</strong> A gift of immovable property must be made by a <strong>registered</strong> instrument signed by the donor and attested by two witnesses (Section 123, Transfer of Property Act, 1882). Stamp duty is payable; concessions may apply for gifts to certain family members.</li>
</ul>
<h2>Which should you choose?</h2>
<p>A Will suits those who wish to keep control over their property during their lifetime. A gift deed suits those who want to transfer property now, for example to settle a family arrangement. Senior citizens should note that the Maintenance and Welfare of Parents and Senior Citizens Act, 2007 permits certain transfers to be declared void if the recipient fails to provide basic amenities as promised.</p>
<p>Personal law may also affect your choice — for example, Muslim law limits bequests by Will to one-third of the estate without the consent of the heirs. Take advice on your specific situation before deciding.</p>`,
  },
  {
    slug: 'rera-complaint-against-builder',
    title: 'Delayed Possession? How to File a RERA Complaint Against Your Builder',
    date: '2026-07-08',
    category: 'Property & RERA',
    excerpt: 'Homebuyers have strong rights under RERA. Learn when and how to approach U.P. RERA for refund or interest on delayed possession.',
    body: `
<p>The <strong>Real Estate (Regulation and Development) Act, 2016</strong> (RERA) was enacted to protect homebuyers and bring transparency to the real estate sector. In Uttar Pradesh, the Act is administered by the <strong>U.P. Real Estate Regulatory Authority (U.P. RERA)</strong>.</p>
<h2>Your key rights</h2>
<ul>
<li>Possession on the date promised in the agreement for sale.</li>
<li>Information about sanctioned plans, approvals and project progress.</li>
<li>Rectification of structural defects reported within five years of possession.</li>
<li>Refund with interest, or interest for each month of delay, if possession is delayed.</li>
</ul>
<h2>Refund or interest?</h2>
<p>Under <strong>Section 18</strong>, if the promoter fails to give possession as agreed, the allottee may choose to <strong>withdraw from the project</strong> and receive a refund of the amount paid with interest, or <strong>continue</strong> in the project and receive interest for every month of delay until possession.</p>
<h2>How to file a complaint</h2>
<ul>
<li>Check that the project is registered on the U.P. RERA website.</li>
<li>Collect the allotment letter, agreement for sale, payment receipts and correspondence with the builder.</li>
<li>File the complaint online under <strong>Section 31</strong>, stating the relief sought.</li>
<li>Attend hearings (often through conciliation and video conference) and pursue execution of the order.</li>
</ul>
<h2>If the order is not obeyed</h2>
<p>RERA orders can be enforced through recovery proceedings. Appeals against RERA orders lie before the Real Estate Appellate Tribunal, and thereafter to the High Court.</p>
<p>A clearly drafted complaint with complete documents improves both the speed and the outcome of the case.</p>`,
  },
  {
    slug: 'noise-pollution-your-rights',
    title: 'Noise Pollution: Your Rights Against Loudspeakers and Late-Night Noise',
    date: '2026-06-02',
    category: 'Pollution & Environment',
    excerpt: 'Loud music at midnight, generators and construction noise are not just nuisances — they can be illegal. Here is what the law says.',
    body: `
<p>Excessive noise harms health, sleep and the ability of students and the elderly to live peacefully. Indian courts have recognised that the right to live free from excessive noise is part of the right to life under <strong>Article 21</strong> of the Constitution.</p>
<h2>The rules</h2>
<p>The <strong>Noise Pollution (Regulation and Control) Rules, 2000</strong>, framed under the Environment (Protection) Act, 1986, prescribe ambient noise limits for industrial, commercial, residential and silence zones. For residential areas, the limits are 55 dB(A) during the day and 45 dB(A) at night. Areas within 100 metres of hospitals, educational institutions and courts may be declared silence zones.</p>
<h2>Loudspeakers at night</h2>
<p>Loudspeakers and public address systems are generally not permitted between <strong>10 p.m. and 6 a.m.</strong>, except in closed premises such as auditoriums, conference rooms and banquet halls. The State Government may allow limited relaxation on a few festive or cultural occasions in a year, as notified.</p>
<h2>How to complain</h2>
<ul>
<li>Call the police on 112 for immediate action against late-night noise.</li>
<li>Make a written complaint to the authority designated under the Rules, usually the District Magistrate or police, and keep a copy.</li>
<li>Record evidence: videos, dates, times and, if possible, sound level readings.</li>
<li>Approach the U.P. Pollution Control Board for industrial or commercial sources.</li>
</ul>
<h2>When authorities do not act</h2>
<p>If repeated complaints are ignored, residents can approach the High Court through a writ petition or the National Green Tribunal. Resident welfare associations often achieve better results by acting together.</p>`,
  },
];

module.exports = { practice, articles, ICONS };
