# PMP Exam Simulator - Exam Management Guide

This folder contains all exam JSON files for the PMP Exam Simulator. You can easily add new exams or edit existing ones by following this guide.

## Quick Start

1. **Add a new exam**: Copy `exam-template.json`, rename it, and fill in your questions
2. **Edit an exam**: Open any `.json` file and modify the questions
3. **Restart the application**: The app will automatically detect your changes

## File Structure

Each exam is a single JSON file with the following structure:

```json
{
  "id": "unique-exam-id",
  "name": "Display Name of Your Exam",
  "totalQuestions": 10,
  "timeLimit": 20,
  "questions": [...]
}
```

### Field Descriptions

- **id** (string, required): Unique identifier for the exam (e.g., `"pmp-mock-1"`)
- **name** (string, required): Display name shown to users (e.g., `"PMP Mock Exam 1 - Fundamentals"`)
- **totalQuestions** (number, required): Must match the number of questions in the array
- **timeLimit** (number, required): Time limit in minutes (e.g., `20` for 20 minutes, `230` for 3 hours 50 minutes)
- **questions** (array, required): Array of question objects

## Question Structure

Each question in the `questions` array follows this format:

```json
{
  "id": 1,
  "question": "Your question text here?",
  "options": [
    "Option A",
    "Option B",
    "Option C",
    "Option D"
  ],
  "correctAnswer": 0,
  "explanation": "Detailed explanation of the correct answer.",
  "domain": "Process"
}
```

### Question Field Descriptions

- **id** (number, required): Question number (should be sequential: 1, 2, 3, ...)
- **question** (string, required): The question text
- **options** (array of strings, required): Answer choices (typically 4 options)
- **correctAnswer** (number, required): Index of the correct option (0 = first option, 1 = second, etc.)
- **explanation** (string, required): Explanation of why the answer is correct
- **domain** (string, required): Must be one of:
  - `"Process"` - Questions about project management processes
  - `"People"` - Questions about team management and leadership
  - `"Business Environment"` - Questions about organizational context

## How to Add a New Exam

### Method 1: Using the Template

1. **Copy the template file**:
   - Duplicate `exam-template.json`
   - Rename it (e.g., `pmp-mock-3.json`)

2. **Update the exam metadata**:
   ```json
   {
     "id": "pmp-mock-3",
     "name": "PMP Mock Exam 3 - Project Planning",
     "totalQuestions": 180,
     "timeLimit": 230,
     ...
   }
   ```

3. **Add your questions**:
   - Fill in each question following the structure above
   - Make sure question IDs are sequential (1, 2, 3, ...)
   - Ensure `correctAnswer` index matches your intended correct option

4. **Verify the count**:
   - `totalQuestions` must equal the number of questions in your array

5. **Save the file** and restart the application

### Method 2: Duplicating an Existing Exam

1. Copy an existing exam file (e.g., `pmp-mock-1.json`)
2. Rename it to a new name (e.g., `pmp-mock-3.json`)
3. Update the `id` and `name` fields
4. Modify the questions as needed
5. Save and restart

## How to Edit an Existing Exam

1. **Open the exam file** you want to edit (e.g., `pmp-mock-1.json`)
2. **Make your changes**:
   - Update question text
   - Change options
   - Modify correct answers
   - Update explanations
   - Change domain classifications
3. **Save the file**
4. **Restart the application** to see your changes

## Best Practices

### For Full-Length PMP Exams

The official PMP exam has:
- **180 questions**
- **230 minutes** (3 hours and 50 minutes)

Set your exam accordingly:
```json
{
  "totalQuestions": 180,
  "timeLimit": 230,
  ...
}
```

### For Practice/Short Exams

For shorter practice sessions:
```json
{
  "totalQuestions": 10,
  "timeLimit": 20,
  ...
}
```

### Domain Distribution

For realistic PMP exams, distribute questions across domains approximately as follows:
- **People**: 42% (~75 questions out of 180)
- **Process**: 50% (~90 questions out of 180)
- **Business Environment**: 8% (~15 questions out of 180)

### Writing Good Questions

1. **Be clear and specific**: Avoid ambiguous wording
2. **Use realistic scenarios**: Base questions on real project situations
3. **Write plausible distractors**: Wrong answers should be believable but clearly incorrect
4. **Provide detailed explanations**: Help users learn from mistakes
5. **Match PMP style**: Study the PMBOK guide and official exam format

## File Naming Conventions

- Use lowercase with hyphens: `pmp-mock-1.json`, `agile-practice.json`
- Make names descriptive but concise
- Avoid spaces and special characters
- The template file (`exam-template.json`) is excluded from loading

## Validation

The application validates each exam file against the following rules:

✅ **Required fields**: id, name, totalQuestions, timeLimit, questions
✅ **Question count**: `totalQuestions` must match array length
✅ **Question IDs**: Should be sequential numbers starting from 1
✅ **Correct answer**: Must be a valid index (0-3 for 4 options)
✅ **Domain**: Must be "Process", "People", or "Business Environment"

If validation fails, the exam won't load and an error will appear in the console.

## Troubleshooting

### Exam doesn't appear in the list
- Check that the file ends with `.json`
- Verify the file is not named `exam-template.json`
- Ensure the JSON syntax is valid (use a JSON validator)
- Check the browser console for validation errors

### Validation errors
- Verify all required fields are present
- Check that `totalQuestions` matches the questions array length
- Ensure `correctAnswer` is a valid index (0-based)
- Verify `domain` is one of the three valid options

### JSON syntax errors
- Use a JSON validator or formatter
- Check for missing commas, brackets, or quotes
- Ensure the last item in arrays/objects has no trailing comma

## Example: Creating a 10-Question Practice Exam

```json
{
  "id": "quick-practice-1",
  "name": "Quick Practice - Agile Fundamentals",
  "totalQuestions": 10,
  "timeLimit": 15,
  "questions": [
    {
      "id": 1,
      "question": "What is the recommended duration for a Scrum sprint?",
      "options": [
        "1 week maximum",
        "2-4 weeks",
        "1 month minimum",
        "As long as needed"
      ],
      "correctAnswer": 1,
      "explanation": "Scrum recommends sprints of 2-4 weeks, with most teams using 2-week sprints. This provides a good balance between planning overhead and flexibility.",
      "domain": "Process"
    }
    // ... 9 more questions
  ]
}
```

## Support

For additional help or questions about exam management, refer to the main application documentation.

---

**Remember**: After adding or editing exam files, restart the application for changes to take effect!
