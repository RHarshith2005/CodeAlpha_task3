import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

export async function parseVoiceToTask(transcript: string, projectMembers: string[]) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return {
      title: transcript.replace(/^create a task( for)?/i, '').trim() || 'Voice task',
      assignee: projectMembers.find((member) => transcript.toLowerCase().includes(member.toLowerCase())) ?? null,
      dueDate: transcript.toLowerCase().includes('today') ? new Date().toISOString() : null,
      priority: transcript.toLowerCase().includes('urgent') ? 'urgent' : 'medium',
      description: transcript || null
    };
  }

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: `Parse this voice command into a structured task. Return ONLY valid JSON.

Voice input: "${transcript}"
Team members available: ${projectMembers.join(', ')}

Return this exact JSON structure:
{
  "title": "short task title",
  "assignee": "name from team or null",
  "dueDate": "ISO date string or null",
  "priority": "urgent|high|medium|low",
  "description": "any extra detail or null"
}`
      }
    ]
  });

  const text = response.content[0].type === 'text' ? response.content[0].text : '';
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}

export async function decomposeTask(taskTitle: string, description?: string) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return [
      `Clarify scope for ${taskTitle}`,
      'Create implementation checklist',
      'Assign owner and due date',
      'Review and close'
    ];
  }

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 500,
    messages: [
      {
        role: 'user',
        content: `Break this task into 3-6 concise subtasks. Return ONLY a JSON array of strings.
Title: ${taskTitle}
Description: ${description ?? ''}`
      }
    ]
  });

  const text = response.content[0].type === 'text' ? response.content[0].text : '[]';
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}
