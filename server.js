import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;
const TOKEN = process.env.REPLICATE_API_TOKEN;
const MODEL_VERSION = 'f4ebc0d95243b1cd5d904f63bf199d4bb587ce676ccfda59e7b5d58be3d08b2b';
const DRIVER_VIDEO = 'https://replicate.delivery/pbxt/LEQxLFMUNZMiKt5PWjyMJIbTdvKAb5j3f0spuiEwt9TEbo8B/d0.mp4';

app.use(express.json({ limit: '1mb' }));
app.use(express.static('public'));

app.post('/api/animate', async (req, res) => {
  if (!TOKEN) return res.status(503).json({ error: 'সার্ভারে Replicate API token সেট করা হয়নি।' });
  const { imageData } = req.body || {};
  if (typeof imageData !== 'string' || !imageData.startsWith('data:image/')) {
    return res.status(400).json({ error: 'একটি বৈধ ছবি আপলোড করুন।' });
  }
  if (imageData.length > 350_000) return res.status(413).json({ error: 'ছবিটি খুব বড়। আবার কম সাইজে আপলোড করুন।' });

  try {
    const create = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
        Prefer: 'wait=60'
      },
      body: JSON.stringify({
        version: MODEL_VERSION,
        input: {
          face_image: imageData,
          driving_video: DRIVER_VIDEO,
          live_portrait_dsize: 512,
          live_portrait_scale: 2.3,
          video_frame_load_cap: 128,
          live_portrait_lip_zero: true,
          live_portrait_relative: true,
          live_portrait_vx_ratio: 0,
          live_portrait_vy_ratio: -0.12,
          live_portrait_stitching: true,
          video_select_every_n_frames: 1,
          live_portrait_eye_retargeting: false,
          live_portrait_lip_retargeting: false,
          live_portrait_lip_retargeting_multiplier: 1,
          live_portrait_eyes_retargeting_multiplier: 1
        }
      })
    });
    let prediction = await create.json();
    if (!create.ok) return res.status(create.status).json({ error: prediction.detail || prediction.error || 'AI সার্ভিস অনুরোধ গ্রহণ করেনি।' });

    // Replicate may return before completion; poll the prediction until it finishes.
    let attempts = 0;
    while (['starting', 'processing'].includes(prediction.status) && attempts < 90) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const check = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      });
      prediction = await check.json();
      attempts++;
    }
    if (prediction.status !== 'succeeded') {
      return res.status(502).json({ error: prediction.error || `ভিডিও তৈরি হয়নি (স্ট্যাটাস: ${prediction.status})` });
    }
    const output = Array.isArray(prediction.output) ? prediction.output[0] : prediction.output;
    const videoUrl = typeof output === 'string' ? output : output?.url;
    if (!videoUrl) return res.status(502).json({ error: 'AI থেকে ভিডিও লিংক পাওয়া যায়নি।' });
    res.json({ videoUrl });
  } catch (error) {
    res.status(500).json({ error: 'সার্ভারের সঙ্গে যোগাযোগে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।' });
  }
});

app.listen(PORT, () => console.log(`Photo Motion AI running on port ${PORT}`));
