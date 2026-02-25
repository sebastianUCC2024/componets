# Dashboard Components

This is a responsive dashboard interface built with Next.js, TypeScript, and Tailwind CSS. The design follows a mobile-first approach using CSS Grid and Flexbox.

## Component Structure

### Icons (`/icons`)
- `CheckIcon.tsx` - Checkmark icon for completed states
- `PlayIcon.tsx` - Play button icon for in-progress states  
- `LockIcon.tsx` - Lock icon for secure/authentication states
- `QuestionIcon.tsx` - Question mark icon for help sections

### UI Components (`/ui`)
- `Button.tsx` - Reusable button with variants (primary, secondary, outline)
- `Badge.tsx` - Status badges with color variants
- `Card.tsx` - Base card component with padding options
- `Input.tsx` - Form input with label and error states
- `ProgressBar.tsx` - Progress indicator with color options
- `StepIndicator.tsx` - Circular step indicator with status states
- `MobileStepIndicator.tsx` - Mobile-optimized step progress

### Step Components (`/steps`)
- `StepItem.tsx` - Individual step item for vertical navigation
- `HorizontalSteps.tsx` - Horizontal step progress indicator

### Card Components (`/cards`)
- `ProcessCard.tsx` - Process status cards with icons and badges
- `PaymentCard.tsx` - Payment form with card details and billing
- `ReviewCard.tsx` - Application review status with progress
- `HelpCard.tsx` - Help/contact card with decorative elements

### Layout Components (`/layout`)
- `StepsSidebar.tsx` - Left sidebar with step navigation and help
- `Dashboard.tsx` - Main dashboard layout with responsive grid

## Responsive Design

The dashboard uses a mobile-first approach:

- **Mobile (< 1024px)**: Single column layout with mobile step indicator
- **Desktop (≥ 1024px)**: Multi-column grid with sidebar navigation
- **Large screens (≥ 1280px)**: Optimized 2-column content layout

## Design System

### Colors
- Primary: Blue (blue-600, blue-500)
- Success: Green (green-500, green-100)
- Warning: Yellow (yellow-500, yellow-100)
- Neutral: Gray scale (gray-50 to gray-900)

### Typography
- Font sizes: text-xs (12px) to text-lg (18px)
- Font weights: font-medium (500), font-semibold (600)

### Spacing
- Consistent gap system: gap-1 to gap-6
- Padding: p-4 to p-8
- Margins: Auto-managed through flexbox and grid

## Usage

Import the main Dashboard component:

```tsx
import Dashboard from './components/layout/Dashboard';

export default function Home() {
  return <Dashboard />;
}
```

The dashboard is fully self-contained and responsive out of the box.