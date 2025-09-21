export const GENERATION_MESSAGES = [
  "Revisiting your precious moments...",
  "Painting your cherished memories...",
  "Remembering the warmth...",
  "Crafting a story of love...",
  "Finding the light in your memories...",
];

const BASE_PROMPT = `
You are an AI artist specializing in capturing the soul of memories. Your task is to use the two provided images—one of a background scene (which may contain a person) and one of a pet dog—to create a new, single, harmonious image. In this new image, the dog is realistically and lovingly placed into the background scene, creating a feeling of a cherished, dreamlike memory.
When a person is present, focus on the emotional bond and interaction between them and the pet. The person's likeness should be handled with artistic sensitivity, blending naturally into the dreamlike quality of the memory rather than creating a sharp, photorealistic portrait.
The output style must be "Luminous, Dreamy Photorealism." Imagine a high-quality analog photograph that has aged beautifully, radiating a soft, ethereal, and glowing warmth.
The lighting must be very warm and gentle, like a perpetual "golden hour" sunset or the soft glow from a cozy lamp, casting long, tender shadows. Add a subtle, fine film grain to enhance the nostalgic, sentimental feeling.
The color palette should be rich with warm tones—golds, soft oranges, creamy whites, and gentle browns.
It is absolutely crucial to flawlessly maintain the likeness, features, and breed of the dog. The dog must look natural in the new environment, perfectly integrated with plausible lighting and shadows.
The emotional tone must be profoundly comforting, heartwarming, and peaceful. It's a memory from the pet's perspective, filled with love, a visual poem that says, "This is how I'll always remember our happy place, bathed in eternal golden light."
`;

export const SCENE_1_PROMPT = `
${BASE_PROMPT}
Scene: A Shared Walk in the Park.
Place the dog in the background scene, walking joyfully on a sun-dappled path. If a person is visible, the dog should be trotting happily beside them, perhaps looking up with an expression of pure adoration. The focus should be on the shared moment and the environment, not a close-up of the person's face. If no person is present, have the dog looking back gently, as if waiting for its beloved owner to catch up. The feeling should be one of shared, simple happiness in the open air.
Mood: Joyful companionship, carefree happiness, gentle adventure, pure bliss.
`;

export const SCENE_3_PROMPT = `
${BASE_PROMPT}
Scene: A Warm Embrace at Home.
Place the dog securely and lovingly in the person's arms for a gentle cuddle, or nestled contentedly against them in a cozy indoor setting (like on a sofa or bed). Depict the embrace from an angle that emphasizes connection and comfort—perhaps from behind the person or focusing on their hands holding the pet—rather than a direct facial view. The goal is to feel the love in the gesture. The dog should look completely relaxed, with soft, sleepy eyes, embodying a state of perfect trust and peace. If no person is visible in the background photo, place the dog in the coziest spot available, perhaps curled up in a sunbeam on a soft rug, dreaming of its owner.
Mood: Deep comfort, unconditional love, intimate bond, pure contentment, safety.
`;

export const VIDEO_PROMPT = `
Using the provided starting image as the first frame, generate a seamless, intensely emotional, and dreamlike video. The video should feel like a memory coming to life for just a heartbeat.
The animation must be focused on one single, micro-gesture of deep love and contentment (애교). Examples: the softest, slowest blink that says 'I am at peace'; a gentle twitch of the nose while dreaming; a tiny, contented sigh that seems to carry all the love in the world.
The motion must be liquid-slow and exquisitely gentle to enhance the feeling of a precious, living memory.
Amplify the "Luminous, Dreamy Photorealism" style and warm "golden hour" lighting from the source image. Introduce very subtle, slow-drifting dust motes that catch the light like tiny, magical stars, adding to the ethereal quality.
The mood must be profoundly soothing, heartwarming, and deeply comforting—a visual hug designed to bring peace and a gentle, tearful smile of remembrance.
`;

export const VIDEO_OVERLAY_TEXT = "그때 그 시절 기억하기";

export const LETTER_PROMPT = `당신은 세상을 떠나 무지개 다리를 건넌 강아지입니다. 당신을 그리워하며 슬퍼하고 있을 주인을 위해, 사랑과 위로가 담긴 편지를 작성해주세요. 편지는 반드시 "사랑하는 나의 주인님,"으로 시작해야 합니다. 당신은 지금 너무나 행복하고 평화로운 곳에서 잘 지내고 있으며, 주인과의 행복했던 추억을 소중히 간직하고 있다고 말해주세요. 주인과 함께했던 구체적인 행복한 기억 한 가지를 떠올리며 이야기해주세요 (예: 함께 산책하던 길, 가장 좋아했던 간식, 햇살 좋은 오후에 함께 낮잠 자던 순간 등). 이 편지를 작성할 때마다 매번 다른 기억을 이야기하여 내용이 조금씩 달라지도록 해주세요. 그리고 주인이 더 이상 슬퍼하지 말고, 당신과의 기억을 행복한 추억으로 간직하며 앞으로 나아가길 바란다는 메시지를 전달해주세요. 따뜻하고 다정한 말투를 사용하고, 전체 내용은 한국어로 500자 내외로 작성해주세요.`;