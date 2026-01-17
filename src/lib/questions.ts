export type Question = {
  level: number;
  text: {
    en: string;
    ar: string;
  };
};

export const questions: Question[] = [
  // Level 1: Foundations & Memories
  { level: 1, text: { en: "Describe a moment when you felt most connected to me. What were we doing?", ar: "احكيلي عن أكتر لحظة حسيت فيها إننا قريبين من بعض أوي.. كنا بنعمل إيه وقتها؟" } },
  { level: 1, text: { en: "What's a cherished memory from your childhood that has shaped who you are today?", ar: "إيه أكتر ذكرى غالية عليك من طفولتك وبتحس إنها خلتك الشخص اللي أنت عليه النهاردة؟" } },
  { level: 1, text: { en: "If you could capture the essence of 'us' in a single image or sound, what would it be?", ar: "لو تقدر تلخص روح علاقتنا (كلمة 'إحنا') في صورة أو صوت واحد، هيكون إيه؟" } },
  { level: 1, text: { en: "What is a small, everyday gesture of mine that makes you feel loved?", ar: "إيه الحاجة البسيطة اللي بعملها كل يوم وبتحسسك إنك محبوب؟" } },
  { level: 1, text: { en: "What song reminds you of our relationship and why?", ar: "إيه أكتر أغنية بتفكرك بينا؟ وليه؟" } },
  { level: 1, text: { en: "What was your first impression of me, and how has it changed?", ar: "إيه كان أول انطباع خدته عني؟ وإزاي اتغير مع الوقت؟" } },
  { level: 1, text: { en: "Share a story where you felt incredibly proud to be with me.", ar: "احكيلي عن موقف حسيت فيه إنك فخور بجد إنك معايا." } },
  { level: 1, text: { en: "What's a simple pleasure we share that you wouldn't trade for anything?", ar: "إيه المتعة البسيطة اللي بنعملها سوا ومستعدش تبدلها بأي حاجة تانية؟" } },
  { level: 1, text: { en: "How do you define 'home', and how have I become a part of it?", ar: "يعني إيه 'بيت' بالنسبة لك؟ وإزاي بقيت أنا جزء منه؟" } },
  { level: 1, text: { en: "What's a funny quirk of mine that you secretly adore?", ar: "إيه أكتر حركة غريبة أو مضحكة بعملها وبتحبها في السر؟" } },
  { level: 1, text: { en: "If we could go back to one day in our relationship and relive it, which day would it be and why?", ar: "لو نقدر نرجع ليوم واحد بس عشناه سوا ونعيده تاني، تختار أنهي يوم؟ وليه؟" } },
  { level: 1, text: { en: "What's something you admire about my friendships with others?", ar: "إيه أكتر حاجة بتعجبك في طريقتي مع صحابي؟" } },

  // Level 2: Emotions & Vulnerabilities
  { level: 2, text: { en: "When do you feel most emotionally safe to be your complete self with me?", ar: "إمتى بتحس إنك مرتاح ومطمن وبتقدر تكون على طبيعتك تماماً معايا؟" } },
  { level: 2, text: { en: "What's a fear you have about the future that I can help you with?", ar: "إيه أكتر حاجة مخوفاك من المستقبل وأقدر أساعدك فيها؟" } },
  { level: 2, text: { en: "Describe a time I misunderstood your feelings. How could we have communicated better?", ar: "احكيلي عن مرة فهمت مشاعرك فيها غلط.. كان المفروض نتصرف إزاي عشان ده ميحصلش؟" } },
  { level: 2, text: { en: "What does 'support' look like to you when you are feeling stressed or overwhelmed?", ar: "يعني إيه 'دعم' بالنسبة لك لما تكون مضغوط أو تعبان؟" } },
  { level: 2, text: { en: "What is a part of yourself that you are still learning to love?", ar: "إيه الحاجة اللي في شخصيتك لسه بتحاول تتصالح معها أو تحبها؟" } },
  { level: 2, text: { en: "In what ways do you feel we are emotionally different, and how does that strengthen us?", ar: "بتحس إننا مختلفين عن بعض عاطفياً في إيه؟ وإزاي الاختلاف ده بيخلينا أقوى؟" } },
  { level: 2, text: { en: "What's something you need from me but might be hesitant to ask for?", ar: "إيه الحاجة اللي محتاجها مني بس ساعات بتتردد إنك تطلبها؟" } },
  { level: 2, text: { en: "How has our relationship changed your perspective on love?", ar: "علاقتنا غيرت نظرتك للحب إزاي؟" } },
  { level: 2, text: { en: "What is a recurring dream or nightmare you have, if any?", ar: "إيه الحلم أو الكابوس اللي بيتكرر معاك كتير؟" } },
  { level: 2, text: { en: "Share a time you felt lonely, even when we were together. What could have helped?", ar: "احكيلي عن مرة حسيت فيها إنك لوحدك رغم إننا كنا سوا.. وقتها إيه اللي كان ممكن يخليك أحسن؟" } },
  { level: 2, text: { en: "What’s one apology you’ve been holding onto that you’d like to give or receive?", ar: "هل فيه اعتذار جواك لسه مطلعش، سواء كان ليَّ أو مستنيه مني؟" } },
  { level: 2, text: { en: "How do you recharge your emotional batteries after a difficult day?", ar: "إزاي بتفصل وتفوق تاني (تشحن طاقتك) بعد يوم صعب؟" } },

  // Level 3: Growth & Aspirations
  { level: 3, text: { en: "What is a dream you have for yourself that you haven't shared with anyone?", ar: "إيه الحلم اللي نفسك تحققه لنفسك ومقولتوش لحد قبل كده؟" } },
  { level: 3, text: { en: "How do you think you have grown as a person since we met?", ar: "بتحس إنك كبرت أو نضجت إزاي من ساعة ما عرفنا بعض؟" } },
  { level: 3, text: { en: "What is a legacy you want to leave behind in your life and work?", ar: "إيه الأثر اللي تحب تسيبه وراك في حياتك وفي شغلك؟" } },
  { level: 3, text: { en: "How can we better challenge each other to grow into the best versions of ourselves?", ar: "إزاي نقدر نشجع بعض ونزق بعض عشان نكون أحسن نسخة من نفسنا؟" } },
  { level: 3, text: { en: "What does a 'meaningful life' mean to you, and are you living it?", ar: "يعني إيه بالنسبة لك 'حياة ليها معنى'؟ وهل حاسس إنك عايشها فعلاً؟" } },
  { level: 3, text: { en: "If we could embark on a project together (business, creative, charity), what would it be?", ar: "لو هنعمل مشروع سوا (بيزنس، فن، خير)، تحب يكون إيه؟" } },
  { level: 3, text: { en: "What is a skill you admire in me that you would like to develop in yourself?", ar: "إيه المهارة اللي فيَّ ومعجب بيها ونفسك تتعلمها أو تكون عندك؟" } },
  { level: 3, text: { en: "What's a personal 'rule' you live by?", ar: "إيه أكتر قاعدة أو مبدأ ماشي بيه في حياتك؟" } },
  { level: 3, text: { en: "Where do you see us in 10 years? Let's dream big and specific.", ar: "شايفنا فين كمان 10 سنين؟ تعال نحلم بالتفصيل ومن غير حدود." } },
  { level: 3, text: { en: "What's one thing you'd like to learn with me?", ar: "إيه الحاجة اللي نفسك تتعلمها ونبدأ فيها سوا؟" } },
  { level: 3, text: { en: "How has your definition of 'success' evolved over the years?", ar: "إزاي تعريفك للنجاح اتغير على مدار السنين؟" } },
  { level: 3, text: { en: "What is one fear that holds you back from pursuing a goal?", ar: "إيه الخوف اللي بيعطلك أو بيمنعك إنك توصل لهدف معين؟" } },

  // Level 4: Deep Connection & Future
  { level: 4, text: { en: "What does 'unconditional love' mean to you, and do you feel we have it?", ar: "يعني إيه بالنسبة لك 'حب من غير شروط'؟ وهل حاسس إنه موجود بينا؟" } },
  { level: 4, text: { en: "How can we ensure our individual identities thrive within our partnership?", ar: "إزاي نقدر نحافظ على شخصية كل واحد فينا ونطورها وإحنا مع بعض؟" } },
  { level: 4, text: { en: "What is a core value we must always share to make our relationship work?", ar: "إيه أكتر قيمة أو مبدأ لازم نفضل متفقين عليها عشان علاقتنا تنجح؟" } },
  { level: 4, text: { en: "When you picture us old and gray, what do you see us doing?", ar: "لما تتخيلنا وإحنا عواجيز وشعرنا أبيض، شايفنا بنعمل إيه؟" } },
  { level: 4, text: { en: "What is a difficult truth about our relationship that we need to acknowledge?", ar: "إيه الحقيقة الصعبة في علاقتنا اللي محتاجين نواجهها ونعترف بيها؟" } },
  { level: 4, text: { en: "What does commitment mean to you beyond monogamy?", ar: "يعني إيه بالنسبة لك كلمة 'التزام' بعيداً عن فكرة إننا مع بعض وبس؟" } },
  { level: 4, text: { en: "How do we handle conflict? What can we improve?", ar: "إحنا بنتعامل مع المشاكل إزاي؟ وإيه اللي محتاجين نحسنه في طريقتنا؟" } },
  { level: 4, text: { en: "What is a promise you want to make to me for our future?", ar: "إيه الوعد اللي تحب توعدني بيه عشان خاطر مستقبلنا؟" } },
  { level: 4, text: { en: "If our relationship was a story, what would be the title of the next chapter?", ar: "لو حياتنا قصة، تفتكر الفصل اللي جاي هيكون عنوانه إيه؟" } },
  { level: 4, text: { en: "What is the most important lesson our relationship has taught you?", ar: "إيه أهم درس اتعلمته من علاقتنا لحد دلوقتي؟" } },
  { level: 4, text: { en: "In what way do you want us to be 'that couple' others look up to?", ar: "تحب نكون 'الثنائي' اللي الناس بتشوفهم وتقول يا ريتنا زيهم في إيه بالظبط؟" } },
  { level: 4, text: { en: "What does forgiveness look like in our relationship?", ar: "شكل التسامح بينا عامل إزاي؟" } }
];