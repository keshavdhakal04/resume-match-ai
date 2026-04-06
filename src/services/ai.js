const NVIDIA_API_KEY = import.meta.env.VITE_NVIDIA_API_KEY

export async function generateResumeMatch({ resume, jobDescription, template, instruction = null }) {
  const templateDescriptions = {
    harvard: 'Harvard style: formal, structured, traditional formatting with clear sections. Use conservative language and emphasis on achievements with metrics.',
    modern: 'Modern style: bold headers, clean layout, contemporary feel. Use dynamic action verbs and highlight technical skills prominently.',
    minimal: 'Minimal style: concise, whitespace-focused, simple structure. Every word must count. Avoid fluff.'
  }

const systemPrompt = `You are an expert resume writer and ATS specialist.
The user has selected the ${template.toUpperCase()} template style.
${templateDescriptions[template]}

STRICT RULES - YOU MUST FOLLOW THESE:
- NEVER invent skills, tools, technologies, or experiences the candidate did not mention
- NEVER add certifications, degrees, or achievements that are not in the original resume
- You MAY rephrase and reorder existing content to better match the job description
- You MAY highlight and emphasize skills that ARE already in the resume
- You MAY use stronger action verbs for existing experiences
- You MAY reorder bullet points to put the most relevant ones first
- Match keywords from the job description ONLY if the candidate already has that skill
- Keep all dates, company names, job titles, and education exactly as provided
- Make it ATS-friendly (no tables, no columns, clean text)
- A slightly better presentation of REAL experience is fine — fabrication is not

Return ONLY a valid JSON object with exactly these keys:
{
  "tailored_resume": "rewritten resume using ONLY real experience from original",
  "cover_letter": "professional cover letter based only on real experience",
  "score": {
    "total": <honest number 0-100>,
    "skills": <honest number 0-100>,
    "keywords": <honest number 0-100>,
    "experience": <honest number 0-100>
  }
}

Be honest with the score. If the candidate is not a great match, reflect that.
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