export type Question = {
  level: number;
  text: {
    en: string;
    ar: string;
  };
};

export const questions: Question[] = [
  // Level 1: Foundations & Memories
  { level: 1, text: { en: "Describe a moment when you felt most connected to me. What were we doing?", ar: "صف لحظة شعرت فيها بأقوى ارتباط بي. ماذا كنا نفعل؟" } },
  { level: 1, text: { en: "What's a cherished memory from your childhood that has shaped who you are today?", ar: "ما هي ذكرى عزيزة من طفولتك شكلت شخصيتك اليوم؟" } },
  { level: 1, text: { en: "If you could capture the essence of 'us' in a single image or sound, what would it be?", ar: "لو أمكنك التقاط جوهر 'نحن' في صورة أو صوت واحد، ماذا سيكون؟" } },
  { level: 1, text: { en: "What is a small, everyday gesture of mine that makes you feel loved?", ar: "ما هي لفتة صغيرة ويومية أقوم بها تجعلك تشعر بالحب؟" } },
  { level: 1, text: { en: "What song reminds you of our relationship and why?", ar: "ما هي الأغنية التي تذكرك بعلاقتنا ولماذا؟" } },
  { level: 1, text: { en: "What was your first impression of me, and how has it changed?", ar: "ما كان انطباعك الأول عني، وكيف تغير؟" } },
  { level: 1, text: { en: "Share a story where you felt incredibly proud to be with me.", ar: "شارك قصة شعرت فيها بالفخر الشديد لكونك معي." } },
  { level: 1, text: { en: "What's a simple pleasure we share that you wouldn't trade for anything?", ar: "ما هي متعة بسيطة نشترك فيها ولا تستبدلها بأي شيء؟" } },
  { level: 1, text: { en: "How do you define 'home', and how have I become a part of it?", ar: "كيف تعرف 'المنزل'، وكيف أصبحت جزءًا منه؟" } },
  { level: 1, text: { en: "What's a funny quirk of mine that you secretly adore?", ar: "ما هي عادة غريبة ومضحكة لي تعشقها سراً؟" } },
  { level: 1, text: { en: "If we could go back to one day in our relationship and relive it, which day would it be and why?", ar: "لو أمكننا العودة إلى يوم واحد في علاقتنا ونعيشه مرة أخرى، أي يوم سيكون ولماذا؟" } },
  { level: 1, text: { en: "What's something you admire about my friendships with others?", ar: "ما هو الشيء الذي تعجب به في صداقاتي مع الآخرين؟" } },

  // Level 2: Emotions & Vulnerabilities
  { level: 2, text: { en: "When do you feel most emotionally safe to be your complete self with me?", ar: "متى تشعر بالأمان العاطفي لتكون على طبيعتك تمامًا معي؟" } },
  { level: 2, text: { en: "What's a fear you have about the future that I can help you with?", ar: "ما هو الخوف الذي لديك بشأن المستقبل والذي يمكنني مساعدتك فيه؟" } },
  { level: 2, text: { en: "Describe a time I misunderstood your feelings. How could we have communicated better?", ar: "صف مرة أسأت فيها فهم مشاعرك. كيف كان بإمكاننا التواصل بشكل أفضل؟" } },
  { level: 2, text: { en: "What does 'support' look like to you when you are feeling stressed or overwhelmed?", ar: "كيف يبدو 'الدعم' لك عندما تشعر بالتوتر أو الإرهاق؟" } },
  { level: 2, text: { en: "What is a part of yourself that you are still learning to love?", ar: "ما هو الجزء من نفسك الذي لا تزال تتعلم أن تحبه؟" } },
  { level: 2, text: { en: "In what ways do you feel we are emotionally different, and how does that strengthen us?", ar: "بأي طرق تشعر أننا مختلفون عاطفيًا، وكيف يقوينا ذلك؟" } },
  { level: 2, text: { en: "What's something you need from me but might be hesitant to ask for?", ar: "ما هو الشيء الذي تحتاجه مني ولكنك قد تتردد في طلبه؟" } },
  { level: 2, text: { en: "How has our relationship changed your perspective on love?", ar: "كيف غيرت علاقتنا وجهة نظرك عن الحب؟" } },
  { level: 2, text: { en: "What is a recurring dream or nightmare you have, if any?", ar: "ما هو حلم متكرر أو كابوس لديك، إن وجد؟" } },
  { level: 2, text: { en: "Share a time you felt lonely, even when we were together. What could have helped?", ar: "شارك مرة شعرت فيها بالوحدة، حتى عندما كنا معًا. ما الذي كان يمكن أن يساعد؟" } },
  { level: 2, text: { en: "What’s one apology you’ve been holding onto that you’d like to give or receive?", ar: "ما هو الاعتذار الذي تمسكت به وتود أن تقدمه أو تتلقاه؟" } },
  { level: 2, text: { en: "How do you recharge your emotional batteries after a difficult day?", ar: "كيف تعيد شحن بطارياتك العاطفية بعد يوم صعب؟" } },

  // Level 3: Growth & Aspirations
  { level: 3, text: { en: "What is a dream you have for yourself that you haven't shared with anyone?", ar: "ما هو الحلم الذي لديك لنفسك ولم تشاركه مع أي شخص؟" } },
  { level: 3, text: { en: "How do you think you have grown as a person since we met?", ar: "كيف تعتقد أنك نضجت كشخص منذ أن التقينا؟" } },
  { level: 3, text: { en: "What is a legacy you want to leave behind in your life and work?", ar: "ما هو الإرث الذي تريد أن تتركه وراءك في حياتك وعملك؟" } },
  { level: 3, text: { en: "How can we better challenge each other to grow into the best versions of ourselves?", ar: "كيف يمكننا أن نتحدى بعضنا البعض بشكل أفضل لنصبح أفضل نسخ من أنفسنا؟" } },
  { level: 3, text: { en: "What does a 'meaningful life' mean to you, and are you living it?", ar: "ماذا تعني 'الحياة ذات المعنى' بالنسبة لك، وهل تعيشها؟" } },
  { level: 3, text: { en: "If we could embark on a project together (business, creative, charity), what would it be?", ar: "لو أمكننا الشروع في مشروع معًا (تجاري، إبداعي، خيري)، ماذا سيكون؟" } },
  { level: 3, text: { en: "What is a skill you admire in me that you would like to develop in yourself?", ar: "ما هي المهارة التي تعجبك فيّ وتود تطويرها في نفسك؟" } },
  { level: 3, text: { en: "What's a personal 'rule' you live by?", ar: "ما هي 'القاعدة' الشخصية التي تعيش بها؟" } },
  { level: 3, text: { en: "Where do you see us in 10 years? Let's dream big and specific.", ar: "أين ترىنا بعد 10 سنوات؟ دعنا نحلم بشكل كبير ومحدد." } },
  { level: 3, text: { en: "What's one thing you'd like to learn with me?", ar: "ما هو الشيء الوحيد الذي تود أن تتعلمه معي؟" } },
  { level: 3, text: { en: "How has your definition of 'success' evolved over the years?", ar: "كيف تطور تعريفك لـ 'النجاح' على مر السنين؟" } },
  { level: 3, text: { en: "What is one fear that holds you back from pursuing a goal?", ar: "ما هو الخوف الذي يمنعك من متابعة هدف ما؟" } },

  // Level 4: Deep Connection & Future
  { level: 4, text: { en: "What does 'unconditional love' mean to you, and do you feel we have it?", ar: "ماذا يعني لك 'الحب غير المشروط'، وهل تشعر أنه موجود بيننا؟" } },
  { level: 4, text: { en: "How can we ensure our individual identities thrive within our partnership?", ar: "كيف يمكننا ضمان ازدهار هوياتنا الفردية ضمن شراكتنا؟" } },
  { level: 4, text: { en: "What is a core value we must always share to make our relationship work?", ar: "ما هي القيمة الأساسية التي يجب أن نتشاركها دائمًا لإنجاح علاقتنا؟" } },
  { level: 4, text: { en: "When you picture us old and gray, what do you see us doing?", ar: "عندما تتخيلنا كبارًا في السن، ماذا ترانا نفعل؟" } },
  { level: 4, text: { en: "What is a difficult truth about our relationship that we need to acknowledge?", ar: "ما هي الحقيقة الصعبة حول علاقتنا التي نحتاج إلى الاعتراف بها؟" } },
  { level: 4, text: { en: "What does commitment mean to you beyond monogamy?", ar: "ماذا يعني لك الالتزام بما يتجاوز العلاقة الأحادية؟" } },
  { level: 4, text: { en: "How do we handle conflict? What can we improve?", ar: "كيف نتعامل مع الخلاف؟ ما الذي يمكننا تحسينه؟" } },
  { level: 4, text: { en: "What is a promise you want to make to me for our future?", ar: "ما هو الوعد الذي تريد أن تقطعه لي من أجل مستقبلنا؟" } },
  { level: 4, text: { en: "If our relationship was a story, what would be the title of the next chapter?", ar: "لو كانت علاقتنا قصة، ماذا سيكون عنوان الفصل التالي؟" } },
  { level: 4, text: { en: "What is the most important lesson our relationship has taught you?", ar: "ما هو أهم درس علمته لك علاقتنا؟" } },
  { level: 4, text: { en: "In what way do you want us to be 'that couple' others look up to?", ar: "بأي طريقة تريدنا أن نكون 'ذلك الثنائي' الذي يحتذي به الآخرون؟" } },
  { level: 4, text: { en: "What does forgiveness look like in our relationship?", ar: "كيف يبدو التسامح في علاقتنا؟" } }
];
