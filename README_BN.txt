PHOTO MOTION AI — সেটআপ নির্দেশনা

এটি Android/কম্পিউটারের ব্রাউজারে চলার মতো একটি ওয়েব অ্যাপের সোর্স কোড। AI কাজের জন্য Replicate-এর LivePortrait মডেল ব্যবহার করা হয়েছে।

চালানোর জন্য:
1) Node.js 18 বা তার পরের সংস্করণ ইনস্টল করুন।
2) এই ফোল্ডারে টার্মিনাল খুলে চালান: npm install
3) Replicate অ্যাকাউন্ট খুলে API token তৈরি করুন: https://replicate.com/account/api-tokens
4) token-টি শুধু সার্ভারের environment variable-এ সেট করুন; ওয়েবপেজের HTML/JavaScript-এ কখনো রাখবেন না।
   Linux/macOS: export REPLICATE_API_TOKEN="আপনার_token"
   Windows PowerShell: $env:REPLICATE_API_TOKEN="আপনার_token"
5) চালান: npm start
6) ব্রাউজারে খুলুন: http://localhost:3000

অনলাইনে প্রকাশ করতে Node.js সমর্থিত hosting-এ এই ফোল্ডার deploy করুন এবং hosting-এর Environment Variables-এ REPLICATE_API_TOKEN যোগ করুন।

গুরুত্বপূর্ণ:
- Replicate-এর ব্যবহার অনুযায়ী চার্জ হতে পারে; মডেল পেজে বর্তমান মূল্য দেখুন: https://replicate.com/lightsketch-ai/live-portrait
- এই মডেলটি একটি driving video-র নড়াচড়া অনুসরণ করে। ফলাফল নির্ভর করে ছবির মান ও driving video-র ওপর।
- ছবিটি প্রক্রিয়াকরণের জন্য Replicate-এ পাঠানো হয়। সংবেদনশীল ছবি আপলোড করবেন না।
- API token কাউকে পাঠাবেন না এবং public code-এ রাখবেন না।
- ব্যবহৃত LivePortrait মডেলের লাইসেন্স/ব্যবসায়িক ব্যবহারের শর্ত আগে যাচাই করুন।
