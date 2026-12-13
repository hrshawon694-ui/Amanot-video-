# আমানতের খাতা (Remotion, 1080x1920, 30fps)
npm install
npx remotion studio
npx remotion render Amanat out/amanat.mp4

- public/voice.mp3  = মূল অডিও (৬:২০.৯৮ পর্যন্ত) + ঠিক করা শেষ অংশ, জোড়া দেওয়া
- src/data/timeline.ts, captions.json = স্ক্রিপ্ট + SRT থেকে তৈরি (python3 scripts/build_assets.py <uploads_dir>)
- public/sfx/*.wav = কোডে তৈরি সাউন্ড ইফেক্ট; src/sfx.ts এ টাইমিং
- src/scenes/Scene1..7.tsx = সিন; src/components = ক্যারেক্টার, বাবল, ব্যাকগ্রাউন্ড, আইকন
