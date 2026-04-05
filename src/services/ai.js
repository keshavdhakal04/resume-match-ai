const NVIDIA_API_KEY = import.meta.env.VITE_NVIDIA_API_KEY

export async function generateResumeMatch({ resume, jobDescription, template, instruction = null }) {
  const templateDescriptions = {
    harvard: 'Harvard style: formal, structured, traditional formatting with clear sections. Use conservative language and emphasis on achievements with metrics.',
    modern: 'Modern style: bold headers, clean layout, contemporary feel. Use dynamic action verbs and highlight technical skills prominently.',
    minimal: 'Minimal style: concise, whitespace-focused, simple structure. Every word must count. Avoid fluff.'
  }

  const systemPrompt = `You are an expert resume writer, ATS specialist, and career coach.
The user has selected the ${template.toUpperCase()} template style.
${templateDescriptions[template]}

Your job is to tailor the user's resume to match the job description as closely as possible.
- Match exact keywords from the job description
- Reorder and rewrite bullet points to align with job requirements
- Make it ATS-friendly (no tables, no columns, clean text)
- Keep the same basic structure but optimize language
- Write a matching cover letter in the same style
- Score the match honestly

Return ONLY a valid JSON object with exactly these keys:
{
  "tailored_resume": "full rewritten resume as plain text",
  "cover_letter": "full cover letter as plain text",
  "score": {
    "total": <number 0-100>,
    "skills": <number 0-100>,
    "keywords": <number 0-100>,
    "experience": <number 0-100>
  }
}

No markdown. No explanation. No code blocks. Just the raw JSON object.`

  const userPrompt = instruction
    ? `Here is the user's resume:\n\n${resume}\n\nHere is the job description:\n\n${jobDescription}\n\nPrevious output exists. Apply this instruction to improve it: "${instruction}"\n\nReturn the full updated JSON.`
    : `Here is the user's resume:\n\n${resume}\n\nHere is the job description:\n\n${jobDescription}\n\nGenerate the tailored resume, cover letter, and match score.`

  try {
    const response = await fetch('/nvidia-api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${NVIDIA_API_KEY}`
      },
      body: JSON.stringify({
        model: 'meta/llama-3.3-70b-instruct',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 4000
      })
    })

    if (!response.ok) {
      const err = await response.json()
      return { data: null, error: err.message || 'NVIDIA API error. Please try again.' }
    }

    const result = await response.json()
    const raw = result.choices[0].message.content.trim()
    const clean = raw.replace(/```json|```/g, '').trim()
    return { data: JSON.parse(clean), error: null }

  } catch (err) {
    console.error('Fetch error:', err)
    return { data: null, error: 'Failed to connect to AI. Please try again.' }
  }
}