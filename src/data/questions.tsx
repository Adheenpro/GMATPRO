import React from 'react';

export interface BaseQuestion {
  id: number;
  day: number;
  trackId?: string;
  category: string;
  type: string;
  text: React.ReactNode;
  passage?: React.ReactNode;
  concepts: string[];
  proTip: React.ReactNode;
  options?: { id: string; text: React.ReactNode }[];
  statements?: { id: string; text: React.ReactNode }[];
  correctAnswer: string;
}

export type Question = BaseQuestion;

export const GMAT_QUESTIONS: Question[] = [
  {
    id: 1,
    day: 1,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'If m is an even integer and n is an odd integer, which of the following must be even?',
    options: [
      { id: 'A', text: 'm + n' },
      { id: 'B', text: 'mn + 1' },
      { id: 'C', text: 'm² + n²' },
      { id: 'D', text: 'mn + n' },
      { id: 'E', text: 'm² + 2n' }
    ],
    concepts: ['Number Properties', 'Even/Odd'],
    proTip: 'm² is always even (any even integer squared is even), and 2n is always even regardless of n. Even + even = even, so m² + 2n is always even for all valid m and n.',
    correctAnswer: 'E'
  },
  {
    id: 2,
    day: 1,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'How many integers between 200 and 300 (inclusive) are divisible by both 4 and 6?',
    options: [
      { id: 'A', text: '4' },
      { id: 'B', text: '6' },
      { id: 'C', text: '8' },
      { id: 'D', text: '9' },
      { id: 'E', text: '12' }
    ],
    concepts: ['Divisibility Rules', 'LCM'],
    proTip: 'A number divisible by both 4 and 6 must be divisible by their LCM (12). Multiples of 12 from 200 to 300 range from 204 (17*12) to 300 (25*12). Count: 25 - 17 + 1 = 9.',
    correctAnswer: 'D'
  },
  {
    id: 3,
    day: 1,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'A regional hospital recently reported that patients who were assigned to private rooms recovered from surgery faster than patients who shared rooms with other patients. The hospital administration concluded that private rooms directly cause faster surgical recovery.\n\nWhat is the conclusion of this argument?',
    options: [
      { id: 'A', text: 'Patients in private rooms received better nursing care than those in shared rooms.' },
      { id: 'B', text: 'Private rooms directly cause faster recovery from surgery.' },
      { id: 'C', text: 'The hospital should convert all shared rooms into private rooms.' },
      { id: 'D', text: 'Patient recovery speed is the most important measure of hospital quality.' },
      { id: 'E', text: 'Patients who chose private rooms were healthier to begin with.' }
    ],
    concepts: ['Conclusion & Premise'],
    proTip: 'The conclusion is the main claim the argument is trying to establish. Here, the administration claims that private rooms "directly cause" faster recovery.',
    correctAnswer: 'B'
  },
  {
    id: 4,
    day: 1,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: "A logistics firm introduced a new route-planning algorithm six months ago. Since then, its average fuel costs per delivery have fallen by 18 percent. The firm's operations director concluded that the algorithm is responsible for the fuel savings.\n\nWhich of the following is an assumption upon which the argument depends?",
    options: [
      { id: 'A', text: 'The algorithm was adopted by all drivers in the firm from the first day of implementation.' },
      { id: 'B', text: 'No significant external factor, such as a substantial drop in fuel prices, occurred during the same six-month period.' },
      { id: 'C', text: 'Route-planning algorithms always reduce fuel costs when implemented by logistics firms.' },
      { id: 'D', text: 'Fuel costs represent the largest single expense for the logistics firm.' },
      { id: 'E', text: 'The 18 percent reduction in fuel costs is the largest such reduction the firm has ever achieved.' }
    ],
    concepts: ['Assumption', 'Causal Gap'],
    proTip: 'Use the Negation Test: if fuel prices DID drop significantly, the algorithm might not be the cause of the savings. Negating choice B destroys the conclusion.',
    correctAnswer: 'B'
  },
  {
    id: 5,
    day: 1,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'What is the value of 3x + 2y?',
    statements: [
      { id: '(1)', text: 'x = 5' },
      { id: '(2)', text: 'y = 3' }
    ],
    concepts: ['Basic Algebra', 'Value Question'],
    proTip: 'The expression has two unknowns. You need both x and y to find a unique value. 3(5) + 2(3) = 21.',
    correctAnswer: 'C'
  },
  {
    id: 6,
    day: 1,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'Is the integer n odd?',
    statements: [
      { id: '(1)', text: 'n² − 1 is divisible by 8.' },
      { id: '(2)', text: 'n is divisible by 3.' }
    ],
    concepts: ['Parity', 'Yes/No DS'],
    proTip: 'For (1): if n is odd, (n-1)(n+1) is a product of consecutive even integers, always divisible by 8. If n is even, n²-1 is odd. Thus (1) is sufficient.',
    correctAnswer: 'A'
  },
  {
    id: 7,
    day: 1,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'The GCF of two positive integers a and b is 12, and their LCM is 180. If a = 36, what is the value of b?',
    options: [
      { id: 'A', text: '30' },
      { id: 'B', text: '48' },
      { id: 'C', text: '60' },
      { id: 'D', text: '72' },
      { id: 'E', text: '144' }
    ],
    concepts: ['GCF/LCM', 'Number Properties'],
    proTip: 'Use the property: GCF(a, b) × LCM(a, b) = a × b. 12 × 180 = 36 × b yields b = 60.',
    correctAnswer: 'C'
  },
  {
    id: 8,
    day: 1,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'What is the units digit of 7⁵³?',
    options: [
      { id: 'A', text: '1' },
      { id: 'B', text: '3' },
      { id: 'C', text: '7' },
      { id: 'D', text: '9' },
      { id: 'E', text: '2' }
    ],
    concepts: ['Units Digit', 'Power Cycle'],
    proTip: 'Powers of 7 follow a cycle of 4: 7, 9, 3, 1. 53 ÷ 4 has a remainder of 1. The first digit in the cycle is 7.',
    correctAnswer: 'C'
  },
  {
    id: 9,
    day: 1,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'A pharmaceutical company conducted a six-week clinical trial in which patients with chronic insomnia who took a new herbal supplement reported a 40 percent improvement in sleep quality compared to their baseline. The company concluded that the supplement is effective in treating chronic insomnia.\n\nWhich of the following is an assumption upon which the argument depends?',
    options: [
      { id: 'A', text: 'The herbal supplement has no significant side effects that could affect participants\' willingness to report improvement.' },
      { id: 'B', text: 'The improvement in sleep quality was not primarily attributable to participants\' belief that they were receiving an effective treatment.' },
      { id: 'C', text: 'Chronic insomnia affects a significant proportion of the adult population in most countries.' },
      { id: 'D', text: 'The company tested the supplement on participants who had previously tried other insomnia treatments without success.' },
      { id: 'E', text: 'A 40 percent improvement in sleep quality is sufficient to be considered clinically meaningful by medical standards.' }
    ],
    concepts: ['Assumption', 'Causal Gap', 'Placebo Effect'],
    proTip: 'Causal arguments often assume no alternate cause. Choice B rules out the Placebo effect, which would destroy the causal claim if it were the primary cause.',
    correctAnswer: 'B'
  },
  {
    id: 10,
    day: 1,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'An urban planning committee recommends demolishing a deteriorating historic bridge and replacing it with a modern structure. The committee argues that the modern bridge will reduce traffic congestion on nearby roads, improve pedestrian safety, and significantly lower long-term maintenance costs.\n\nThe committee\'s recommendation is based on all of the following assumptions EXCEPT:',
    options: [
      { id: 'A', text: 'The new bridge will be completed before congestion on nearby roads reaches a critical level.' },
      { id: 'B', text: 'The modern design will meet current safety standards for pedestrian walkways.' },
      { id: 'C', text: 'The estimated long-term maintenance savings will exceed the costs of demolition and new construction.' },
      { id: 'D', text: 'The historic bridge is not structurally repairable at a cost comparable to new construction.' },
      { id: 'E', text: 'Preserving the historic bridge would have greater cultural and tourism value than the costs involved in its preservation.' }
    ],
    concepts: ['Assumption EXCEPT'],
    proTip: 'In "EXCEPT" questions, four choices are required assumptions. Choice E is actually an argument AGAINST the recommendation, not an assumption for it.',
    correctAnswer: 'E'
  },
  {
    id: 11,
    day: 1,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'Is n² > n?',
    statements: [
      { id: '(1)', text: 'n > 0' },
      { id: '(2)', text: 'n is an integer.' }
    ],
    concepts: ['Number Properties', 'Yes/No DS', 'Boundary Testing'],
    proTip: 'Test n=1. 1² is NOT greater than 1. Combining both statements still leaves the case n=1 (No) and n=2 (Yes), so both together are not sufficient.',
    correctAnswer: 'E'
  },
  {
    id: 12,
    day: 1,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'A jar contains only red and blue marbles. What is the total number of marbles in the jar?',
    statements: [
      { id: '(1)', text: 'The ratio of red marbles to blue marbles is 3 : 5.' },
      { id: '(2)', text: 'If 6 red marbles are added to the jar, the ratio of red to blue marbles becomes 3 : 4.' }
    ],
    concepts: ['Ratio Trap', 'Value DS'],
    proTip: 'Statement (1) gives only the ratio. Statement (2) gives an equation with two unknowns. Both together provide two independent equations for two unknowns, allowing us to solve.',
    correctAnswer: 'C'
  },

  // Day 2 Questions
  {
    id: 101,
    day: 2,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'The sum of five consecutive odd integers is 185. What is the largest of these integers?',
    options: [
      { id: 'A', text: '33' },
      { id: 'B', text: '37' },
      { id: 'C', text: '41' },
      { id: 'D', text: '43' },
      { id: 'E', text: '45' }
    ],
    concepts: ['Consecutive Integers'],
    proTip: 'Let the middle integer be n. Then the sum is 5n = 185, so n = 37. The integers are 33, 35, 37, 39, 41. The largest is 41.',
    correctAnswer: 'C'
  },
  {
    id: 102,
    day: 2,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'If |2x − 5| = 11, which of the following gives all possible values of x?',
    options: [
      { id: 'A', text: 'x = 8 only' },
      { id: 'B', text: 'x = −3 only' },
      { id: 'C', text: 'x = 8 or x = −3' },
      { id: 'D', text: 'x = 3 or x = −8' },
      { id: 'E', text: 'x = 8 or x = 3' }
    ],
    concepts: ['Absolute Value'],
    proTip: 'The equation means 2x - 5 = 11 or 2x - 5 = -11. Solving these gives x = 8 or x = -3.',
    correctAnswer: 'C'
  },
  {
    id: 103,
    day: 2,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: "A consumer electronics company launched an intensive social media advertising campaign in the first quarter of the year. During that same quarter, the company's sales of its flagship smartphone increased by 22 percent compared to the previous quarter. The company's marketing director concluded that the social media campaign was responsible for the sales increase.\n\nWhich of the following, if true, most seriously weakens the marketing director's conclusion?",
    options: [
      { id: 'A', text: "The company's social media campaign received several industry awards for creative excellence." },
      { id: 'B', text: 'Competing smartphone manufacturers did not run advertising campaigns during the same quarter.' },
      { id: 'C', text: 'The flagship smartphone had received a significant hardware upgrade and price reduction that took effect at the start of the quarter.' },
      { id: 'D', text: 'Consumer surveys conducted after the campaign showed high brand recall among respondents who had seen the advertisements.' },
      { id: 'E', text: "The company had previously run television advertising campaigns that produced smaller sales increases than 22 percent." }
    ],
    concepts: ['Weaken', 'Alternate Cause'],
    proTip: 'Look for an alternate cause for the sales increase. Price reduction and hardware upgrades are strong alternate explanations.',
    correctAnswer: 'C'
  },
  {
    id: 104,
    day: 2,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'A mid-size hospital in a rural region implemented a telemedicine program three years ago. Patient satisfaction scores at that hospital have since risen to among the highest in the state. A hospital administrator in a densely populated urban district is now proposing that her hospital adopt the same telemedicine program, predicting it will similarly improve patient satisfaction scores.\n\nWhich of the following, if true, most seriously weakens the administrator\'s prediction?',
    options: [
      { id: 'A', text: 'Telemedicine programs require significant upfront investment in technology infrastructure.' },
      { id: 'B', text: 'The rural hospital\'s telemedicine program was designed specifically to address the challenge of patients traveling long distances to receive in-person care, a problem that does not exist in the urban district.' },
      { id: 'C', text: 'Patient satisfaction scores at the urban hospital have declined slightly over the past two years.' },
      { id: 'D', text: 'Several other rural hospitals in the state have not yet adopted telemedicine programs.' },
      { id: 'E', text: 'The administrator has not yet consulted with the urban hospital\'s medical staff about the proposed program.' }
    ],
    concepts: ['Weaken', 'Analogy'],
    proTip: 'An analogy fails if the two situations are not comparable. Identifying that the problem solved in one location (distance) doesn\'t exist in the other breaks the analogy.',
    correctAnswer: 'B'
  },
  {
    id: 105,
    day: 2,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'Is the integer n positive?',
    statements: [
      { id: '(1)', text: 'n² > n' },
      { id: '(2)', text: 'n + |n| > 0' }
    ],
    concepts: ['Number Properties', 'Sign Ambiguity'],
    proTip: 'Statement (1) is true for n > 1 or n < 0. Statement (2) is only true if n > 0. Thus (2) is sufficient.',
    correctAnswer: 'B'
  },
  {
    id: 106,
    day: 2,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'If x and y are non-zero integers, is x/y > 0?',
    statements: [
      { id: '(1)', text: 'x + y > 0' },
      { id: '(2)', text: '|x| = |y|' }
    ],
    concepts: ['Sign Ambiguity', 'Absolute Value'],
    proTip: 'Combining both tells us x = y and x + y > 0, which means x and y must be positive, hence x/y = 1 > 0.',
    correctAnswer: 'C'
  },
  {
    id: 107,
    day: 2,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'How many integers satisfy |3x − 7| < 5?',
    options: [
      { id: 'A', text: '2' },
      { id: 'B', text: '3' },
      { id: 'C', text: '4' },
      { id: 'D', text: '5' },
      { id: 'E', text: '6' }
    ],
    concepts: ['Absolute Value', 'Inequalities'],
    proTip: 'Solve -5 < 3x - 7 < 5. This gives 2/3 < x < 4. The integers are 1, 2, and 3.',
    correctAnswer: 'B'
  },
  {
    id: 108,
    day: 2,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'The product of three consecutive positive integers is always divisible by which of the following?\n\nI. 6\nII. 12\nIII. 24',
    options: [
      { id: 'A', text: 'I only' },
      { id: 'B', text: 'I and II only' },
      { id: 'C', text: 'I and III only' },
      { id: 'D', text: 'II and III only' },
      { id: 'E', text: 'I, II, and III' }
    ],
    concepts: ['Divisibility', 'Consecutive Integers'],
    proTip: 'In any three consecutive integers, at least one is even and one is a multiple of 3. Thus the product is always divisible by 6. Testing 1*2*3 = 6 shows it\'s not always divisible by 12 or 24.',
    correctAnswer: 'A'
  },
  {
    id: 109,
    day: 2,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'Researchers compared the recovery rates of patients who received a new minimally invasive surgical procedure with those of patients who received the traditional open surgery for the same condition. Patients in the minimally invasive group recovered, on average, four days faster. The researchers concluded that minimally invasive surgery leads to faster recovery than open surgery.\n\nWhich of the following, if true, most seriously weakens the researchers\' conclusion?',
    options: [
      { id: 'A', text: 'The minimally invasive procedure costs significantly more than the traditional open surgery.' },
      { id: 'B', text: 'Patients in the minimally invasive group were, on average, eight years younger than patients in the open surgery group, and younger patients are known to recover more quickly from any surgical procedure.' },
      { id: 'C', text: 'The hospitals that offered the minimally invasive procedure also had more experienced post-surgical nursing staff.' },
      { id: 'D', text: 'A small number of patients in the minimally invasive group experienced complications that required follow-up procedures.' },
      { id: 'E', text: 'The study did not account for differences in the medications administered to each group during recovery.' }
    ],
    concepts: ['Weaken', 'Comparison Bias'],
    proTip: 'Weakening a comparison often involves showing the two groups were not comparable (selection bias). Age is a major factor in recovery speeds.',
    correctAnswer: 'B'
  },
  {
    id: 110,
    day: 2,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'A regional airline has seen a 30 percent increase in ticket sales over the past year. The airline\'s CEO attributes this increase to the carrier\'s new frequent-flyer loyalty program, which was launched at the start of the year. The CEO plans to expand the program to attract even more passengers.\n\nAll of the following, if true, would weaken the CEO\'s conclusion that the loyalty program caused the sales increase EXCEPT:',
    options: [
      { id: 'A', text: 'A major competing airline suspended its operations in the region six months ago, redirecting its former passengers to available carriers.' },
      { id: 'B', text: 'The regional airline reduced average ticket prices by 25 percent at the start of the year to compete more aggressively on key routes.' },
      { id: 'C', text: 'The loyalty program has enrolled approximately 4,000 members, fewer than 2 percent of the airline\'s total annual passengers.' },
      { id: 'D', text: 'The airline hired a well-known travel journalist to review its services, resulting in highly favorable coverage in several national publications.' },
      { id: 'E', text: 'Market research confirms that frequent-flyer programs are the single most effective tool airlines use to build long-term customer loyalty.' }
    ],
    concepts: ['Weaken EXCEPT'],
    proTip: 'In EXCEPT questions, look for the one choice that either strengthens or is neutral. Choice E strengthens the general effectiveness of such programs.',
    correctAnswer: 'E'
  },
  {
    id: 111,
    day: 2,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'Is xy > x²?',
    statements: [
      { id: '(1)', text: 'y > x' },
      { id: '(2)', text: 'x > 0' }
    ],
    concepts: ['Sign Ambiguity', 'Algebraic Inequalities'],
    proTip: 'The inequality is x(y-x) > 0. (1) specifies y-x > 0, but x could be negative. (2) specifies x > 0 but not y-x. Both together are sufficient.',
    correctAnswer: 'C'
  },
  {
    id: 112,
    day: 2,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'A bag contains red, blue, and green marbles totalling 48 marbles. What is the number of blue marbles?',
    statements: [
      { id: '(1)', text: 'The ratio of red marbles to blue marbles is 1 : 2.' },
      { id: '(2)', text: 'The number of green marbles is 12 more than the number of red marbles.' }
    ],
    concepts: ['System of Equations', 'Ratios'],
    proTip: 'Use R + B + G = 48. Combining both statements gives R/B=1/2 and G=R+12. Substituting into the sum allows solving for B=18.',
    correctAnswer: 'C'
  },

  // Day 3 Questions
  {
    id: 202,
    day: 3,
    category: 'Data Insights',
    type: 'Multi-Source Reasoning',
    text: 'For each of the following statements, select Yes if it can be inferred from the emails, and No if it cannot.',
    passage: (
      <div className="space-y-4 text-sm">
        <div className="p-3 bg-surface-container rounded-lg border border-outline-variant/10">
          <p className="font-bold mb-1">Email from Operations Director | March 3, 9:14 a.m.</p>
          <p>Our product survey closed yesterday. Did we receive enough completed responses from the initial group to draw statistically valid conclusions? We need at least 600 responses; ideally more. Let me know if we should invite a second wave of respondents.</p>
        </div>
        <div className="p-3 bg-surface-container rounded-lg border border-outline-variant/10">
          <p className="font-bold mb-1">Email from Research Lead | March 3, 10:02 a.m.</p>
          <p>We received exactly 270 completed responses from the first group. We need to invite a second group. Based on this survey type and respondent profile, historical data suggests roughly a 35 percent completion rate for any given invitee. This doesn\'t guarantee that 35 out of every 100 invitees will respond — there\'s inherent variance — so we need to weigh the risk of falling short against the risk of overspending on incentives. Each respondent receives a ₹200 digital voucher as promised. What is the remaining incentive budget?</p>
        </div>
        <div className="p-3 bg-surface-container rounded-lg border border-outline-variant/10">
          <p className="font-bold mb-1">Email from Operations Director | March 3, 11:47 a.m.</p>
          <p>The total allocated budget for respondent incentives is ₹1,80,000. We have already committed to paying all first-wave respondents. We need to stay within the remaining budget while maximizing the chance of reaching our 600-response target.</p>
        </div>
      </div>
    ),
    statements: [
      { id: '1', text: 'The operations director is unwilling to invite more second-wave respondents than were in the first wave.' },
      { id: '2', text: 'The research lead does not expect the second wave alone to guarantee meeting the 600-response target.' },
      { id: '3', text: 'The operations director is willing to exceed the total incentive budget if necessary to meet the research goal.' }
    ],
    concepts: ['Inference', 'Data Interpretation'],
    proTip: 'Check each statement against the specific emails. Budget: ₹1,80,000. First wave: 270 * ₹200 = ₹54,000. Remaining: ₹1,26,000. Max responses allowed: 630. Target: 600 total (330 more). At 35% rate, they need ~943 invites.',
    options: [
      { id: 'A', text: '1: Yes, 2: Yes, 3: No' },
      { id: 'B', text: '1: No, 2: Yes, 3: No' },
      { id: 'C', text: '1: No, 2: No, 3: Yes' },
      { id: 'D', text: '1: Yes, 2: No, 3: No' },
      { id: 'E', text: '1: No, 2: Yes, 3: Yes' }
    ],
    correctAnswer: 'B'
  },
  {
    id: 203,
    day: 3,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'A bookstore\'s inventory consists of fiction, non-fiction, and reference titles. Fiction titles account for 45% of inventory, non-fiction for 35%, and reference for the remainder. If the store has 480 reference titles, approximately how many total titles does it have?',
    options: [
      { id: 'A', text: '2,400' },
      { id: 'B', text: '2,800' },
      { id: 'C', text: '3,200' },
      { id: 'D', text: '4,800' },
      { id: 'E', text: '5,600' }
    ],
    concepts: ['Percentage', 'Arithmetic'],
    proTip: 'Reference titles = 100% − 45% − 35% = 20% of total. So total = 480 / 0.20 = 2,400.',
    correctAnswer: 'A'
  },
  {
    id: 204,
    day: 3,
    category: 'Quantitative Reasoning',
    type: 'Problem Solving',
    text: 'In a local election, candidate Priya received 2% of the 3,500 votes cast. To win, a candidate needed strictly more than 50% of votes. How many additional votes would Priya have needed to win?',
    options: [
      { id: 'A', text: '1,680' },
      { id: 'B', text: '1,681' },
      { id: 'C', text: '1,750' },
      { id: 'D', text: '1,751' },
      { id: 'E', text: '1,800' }
    ],
    concepts: ['Percentage', 'Arithmetic'],
    proTip: 'Priya received 0.02 × 3,500 = 70 votes. To win she needed more than 1,750 votes, so minimum = 1,751. Additional votes needed = 1,751 − 70 = 1,681.',
    correctAnswer: 'B'
  },
  {
    id: 205,
    day: 3,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'On a team project, did Leena complete more tasks than Rohan?',
    statements: [
      { id: '(1)', text: 'Leena completed 5/8 as many tasks as Rohan.' },
      { id: '(2)', text: 'After Rohan finished his work, Leena continued and completed 9 more tasks on her own.' }
    ],
    concepts: ['Ratios', 'Data Sufficiency'],
    proTip: 'Statement (1) tells us Leena completed fewer tasks than Rohan (5/8 < 1), so (1) alone is sufficient. Statement (2) gives no information about Rohan\'s total, so (2) alone is not sufficient.',
    correctAnswer: 'A'
  },
  {
    id: 206,
    day: 3,
    category: 'Data Insights',
    type: 'Data Sufficiency',
    text: 'In a class of 80 students, how many students study both French and Spanish?',
    statements: [
      { id: '(1)', text: '55% of students study French.' },
      { id: '(2)', text: '30 students study Spanish.' }
    ],
    concepts: ['Sets', 'Data Sufficiency'],
    proTip: 'Statement (1) gives French students = 44, but nothing about Spanish or overlap. Statement (2) gives Spanish students = 30, but nothing about French or overlap. Together, we know French = 44 and Spanish = 30 but still cannot determine the overlap without additional information.',
    correctAnswer: 'E'
  },
  {
    id: 207,
    day: 3,
    category: 'Verbal Reasoning',
    type: 'Reading Comprehension',
    passage: 'The Paris Agreement of 2015, ratified by over 190 countries, set a target of limiting average global temperature rise to 1.5°C above pre-industrial levels. This goal rests on the assumption that signatory nations will honor their Nationally Determined Contributions (NDCs) — voluntary emissions reduction pledges submitted by each country. However, analyses by independent climate research bodies indicate that even if all current NDCs were fully implemented, projected warming by 2100 would still reach approximately 2.7°C. Critics point to structural weaknesses in the agreement: NDCs carry no binding enforcement mechanism, and several major emitting nations have submitted pledges that rely heavily on carbon offset markets whose integrity remains contested. Meanwhile, global carbon emissions reached record levels in 2018, suggesting that near-term trajectories remain misaligned with long-term targets.',
    text: 'The passage implies which of the following about the Paris Agreement\'s NDC framework?',
    options: [
      { id: 'A', text: 'It will be rendered obsolete if global temperatures exceed 2°C before 2100.' },
      { id: 'B', text: 'Its effectiveness depends on voluntary compliance that may be insufficient to meet stated targets.' },
      { id: 'C', text: 'The majority of signatory nations have already failed to submit their pledges.' },
      { id: 'D', text: 'Carbon offset markets are universally regarded as ineffective.' },
      { id: 'E', text: 'Independent research bodies have concluded that the 1.5°C target is scientifically unachievable.' }
    ],
    concepts: ['Inference', 'Reading Comprehension'],
    proTip: 'The passage states NDCs have no binding enforcement and even full implementation would fall short of the target, implying the framework depends on voluntary action that is likely insufficient.',
    correctAnswer: 'B'
  },
  {
    id: 208,
    day: 3,
    category: 'Verbal Reasoning',
    type: 'Reading Comprehension',
    passage: 'The Paris Agreement of 2015, ratified by over 190 countries, set a target of limiting average global temperature rise to 1.5°C above pre-industrial levels. This goal rests on the assumption that signatory nations will honor their Nationally Determined Contributions (NDCs) — voluntary emissions reduction pledges submitted by each country. However, analyses by independent climate research bodies indicate that even if all current NDCs were fully implemented, projected warming by 2100 would still reach approximately 2.7°C. Critics point to structural weaknesses in the agreement: NDCs carry no binding enforcement mechanism, and several major emitting nations have submitted pledges that rely heavily on carbon offset markets whose integrity remains contested. Meanwhile, global carbon emissions reached record levels in 2018, suggesting that near-term trajectories remain misaligned with long-term targets.',
    text: 'According to the passage, which of the following best describes global carbon emissions as of 2018, compared to what the Paris Agreement requires?',
    options: [
      { id: 'A', text: 'Emissions had begun declining in line with NDC projections.' },
      { id: 'B', text: 'Emissions had stabilized but remained above target levels.' },
      { id: 'C', text: 'Emissions were at their highest recorded level, inconsistent with required reductions.' },
      { id: 'D', text: 'Emissions data was disputed by major emitting nations.' },
      { id: 'E', text: 'Emissions reductions had been achieved only in countries using carbon offset markets.' }
    ],
    concepts: ['Detail', 'Reading Comprehension'],
    proTip: 'The passage directly states global carbon emissions reached record levels in 2018, which conflicts with the reductions the agreement requires.',
    correctAnswer: 'C'
  },
  {
    id: 209,
    day: 3,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'A logistics company tested a new route optimization algorithm over a 30-day trial period and recorded a 20% reduction in average fuel costs compared to the prior month. The operations team concluded that the algorithm was responsible for the savings. Which of the following, if true, most seriously weakens the operations team\'s conclusion?',
    options: [
      { id: 'A', text: 'The operations team had previously attempted a different algorithm that produced no measurable savings.' },
      { id: 'B', text: 'During the trial period, global diesel prices fell by 22% due to a sudden drop in crude oil supply contracts.' },
      { id: 'C', text: 'The algorithm also reduced average delivery times, which was an additional goal of the pilot program.' },
      { id: 'D', text: 'The routes optimized by the algorithm covered the same geographic regions as those used in the prior month.' },
      { id: 'E', text: 'Several drivers reported that the new routes were easier to navigate than the previous ones.' }
    ],
    concepts: ['Weaken', 'Critical Reasoning'],
    proTip: 'If diesel prices fell 22% during the trial, the fuel cost reduction could be entirely explained by external market conditions rather than the algorithm. This directly undermines the conclusion.',
    correctAnswer: 'B'
  },
  {
    id: 210,
    day: 3,
    category: 'Verbal Reasoning',
    type: 'Critical Reasoning',
    text: 'In an anonymous employee engagement survey, three-quarters of respondents said they were satisfied with their workplace culture. However, the survey may overestimate actual satisfaction levels, because ________.',
    options: [
      { id: 'A', text: 'Some dissatisfied employees may have chosen not to respond, skewing results toward those with positive experiences.' },
      { id: 'B', text: 'Some satisfied employees may have accidentally submitted their surveys twice.' },
      { id: 'C', text: 'Some respondents who claimed to be dissatisfied may actually have mixed feelings.' },
      { id: 'D', text: 'Some employees who are satisfied may have been answering on behalf of dissatisfied colleagues.' },
      { id: 'E', text: 'Some employees who are not satisfied with culture may still be satisfied with their compensation.' }
    ],
    concepts: ['Flaw', 'Critical Reasoning'],
    proTip: 'If dissatisfied employees opted out of the survey, the sample would disproportionately represent satisfied employees, causing an overestimate. This is a classic non-response bias scenario.',
    correctAnswer: 'A'
  },
  {
    id: 211,
    day: 3,
    category: 'Verbal Reasoning',
    type: 'Sentence Correction',
    text: 'There is ongoing debate about whether remote work policies improve or harming employee productivity and collaboration in large organizations.',
    options: [
      { id: 'A', text: 'harming employee productivity and collaboration in large organizations' },
      { id: 'B', text: 'the harm to or improvement of employee productivity and collaboration in large organizations' },
      { id: 'C', text: 'harm to employee productivity and collaboration in large organizations' },
      { id: 'D', text: 'employee productivity and collaboration in large organizations being harmed' },
      { id: 'E', text: 'harming or improving employee productivity and collaboration in large organizations' }
    ],
    concepts: ['Parallelism', 'Sentence Correction'],
    proTip: 'The sentence uses "improve or ___", so the second element must be parallel in form — a verb. "Harming or improving" maintains the gerund parallel with "improve" in context. E is the only option that produces a grammatically parallel and idiomatically clear construction.',
    correctAnswer: 'E'
  },
  {
    id: 212,
    day: 3,
    category: 'Verbal Reasoning',
    type: 'Sentence Correction',
    text: 'By the time the merger was finalized in 2021, the two companies operated independently for over a decade and accumulated very different corporate cultures.',
    options: [
      { id: 'A', text: 'operated independently for over a decade and accumulated' },
      { id: 'B', text: 'had been operating independently for over a decade and had accumulated' },
      { id: 'C', text: 'were operating independently for over a decade and accumulating' },
      { id: 'D', text: 'have operated independently for over a decade and have accumulated' },
      { id: 'E', text: 'operated independently for over a decade, accumulating' }
    ],
    concepts: ['Verb Tense', 'Sentence Correction'],
    proTip: '"By the time the merger was finalized" signals that the independent operation preceded a past event, requiring the past perfect ("had been operating... had accumulated"). Only (B) correctly uses the past perfect for both verbs.',
    correctAnswer: 'B'
  }
];
