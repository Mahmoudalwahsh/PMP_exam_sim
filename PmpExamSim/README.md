# PMP Exam Simulator

A professional exam simulator for PMP (Project Management Professional) certification preparation with realistic exam conditions, comprehensive scoring, and detailed answer explanations.

## Features

✅ **Realistic Exam Simulation**
- Full-length 180-question exams matching the actual PMP exam format
- 230-minute (3h 50m) timer with visual warnings
- Question navigation and flagging system

✅ **Dynamic Exam Management**
- Add unlimited exams by creating JSON files in the `exams` folder
- Automatic exam detection - no code changes required
- Easy exam editing and customization

✅ **Exam Experience**
- Clean, distraction-free interface
- Pause/resume functionality
- Progress tracking (answered/unanswered/flagged questions)
- Question navigator to jump between questions

✅ **Comprehensive Results**
- Overall score percentage
- Pass/fail determination (61% passing score)
- Domain breakdown (Process, People, Business Environment)
- Detailed question review with explanations
- Time tracking

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm run dev
   ```

4. Open your browser to the provided URL (typically `http://localhost:5000`)

## Managing Exams

### Adding New Exams

1. Navigate to the `exams` folder
2. Create a new JSON file (e.g., `pmp-mock-3.json`)
3. Use the provided `exam-template.json` as a starting point
4. Fill in your exam details and questions
5. Restart the application - your exam will appear automatically!

See the [Exam Management Guide](exams/README.md) for detailed instructions.

### Editing Existing Exams

1. Open any `.json` file in the `exams` folder
2. Modify questions, answers, or explanations
3. Save the file
4. Restart the application to see changes

### Exam File Structure

```json
{
  "id": "unique-exam-id",
  "name": "Exam Display Name",
  "totalQuestions": 180,
  "timeLimit": 230,
  "questions": [
    {
      "id": 1,
      "question": "Your question text?",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": 1,
      "explanation": "Why this answer is correct...",
      "domain": "Process"
    }
  ]
}
```

## Domain Classification

Questions are classified into three PMP domains:

- **Process** (50%): Project management processes and methodologies
- **People** (42%): Team leadership and stakeholder management  
- **Business Environment** (8%): Organizational context and strategy

## Application Structure

```
pmp-exam-simulator/
├── exams/                    # Exam JSON files (add your exams here!)
│   ├── pmp-mock-1.json      # Sample exam 1
│   ├── pmp-mock-2.json      # Sample exam 2
│   ├── exam-template.json   # Template for creating new exams
│   └── README.md            # Detailed exam management guide
├── client/                   # Frontend React application
├── server/                   # Backend Express server
└── shared/                   # Shared types and schemas
```

## Taking an Exam

1. **Select an exam** from the dropdown menu
2. **Review exam details** (number of questions, time limit)
3. **Click "Start Exam"** to begin
4. **Answer questions** - select one option per question
5. **Flag questions** for review using the checkbox
6. **Navigate** between questions using Previous/Next or the Question Navigator
7. **Pause** the exam at any time using the Pause button
8. **Submit** when finished to see your results

## Viewing Results

After submitting an exam, you'll see:

- **Overall score** with pass/fail status
- **Domain breakdown** showing performance in each area
- **Detailed review table** with:
  - Your answer vs. correct answer for each question
  - Visual indicators (✓ or ✗)
  - Expandable explanations
  - Full question text and all options

## Tips for Exam Creation

### For Realistic PMP Practice

- **Use 180 questions** for full-length exams
- **Set 230 minutes** for the time limit
- **Distribute domains**: ~90 Process, ~75 People, ~15 Business Environment
- **Write detailed explanations** to aid learning
- **Use realistic scenarios** based on PMBOK guidelines

### For Quick Practice

- **Use 10-50 questions** for focused practice sessions
- **Adjust time accordingly** (e.g., 15-60 minutes)
- **Focus on specific domains** or topics

## Technical Details

- **Frontend**: React + TypeScript + Tailwind CSS + Shadcn UI
- **Backend**: Express.js + Node.js
- **State Management**: React Query
- **Validation**: Zod schemas
- **Styling**: Professional, distraction-free design

## Keyboard Shortcuts

- `1-4` or `A-D`: Select answer options
- `F`: Flag/unflag current question
- `←`: Previous question
- `→`: Next question
- `P`: Pause exam

## FAQ

**Q: How do I add more than 2 exams?**
A: Simply create new JSON files in the `exams` folder following the template structure. There's no limit!

**Q: Can I edit the sample exams?**
A: Yes! Edit `pmp-mock-1.json` or `pmp-mock-2.json` directly. Changes appear after restarting the app.

**Q: What happens if my JSON file has errors?**
A: The exam won't load and you'll see an error in the browser console. Use a JSON validator to check syntax.

**Q: Can I create exams with different numbers of answer options?**
A: Currently, the app expects 4 options per question. You can modify the code to support different formats.

**Q: Is my exam progress saved if I close the browser?**
A: No, progress is not currently saved. Complete your exam in one session or use the pause feature.

**Q: Can I export my results?**
A: Results are currently displayed on-screen only. You can take screenshots or implement export functionality.

## Contributing

Feel free to enhance this application by:
- Adding more exam files
- Improving the UI/UX
- Adding new features (exam history, analytics, etc.)
- Fixing bugs

## License

This is an educational tool for PMP exam preparation. Questions should be original or properly licensed.

## Support

For questions about:
- **Adding/editing exams**: See [exams/README.md](exams/README.md)
- **Application issues**: Check browser console for errors
- **PMP exam content**: Refer to PMBOK Guide and official PMI resources

---

**Good luck with your PMP certification journey!** 🎯
