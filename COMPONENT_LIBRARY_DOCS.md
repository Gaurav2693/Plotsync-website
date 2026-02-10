# PlotSync Home 2.0 - UI Component Library Documentation

## Overview
This is a reusable UI component library designed specifically for PlotSync AI's Home 2.0 design system. All components maintain consistency with the Figma design specifications.

## Design Tokens

### Colors
- **Primary Dark**: `#0B1F2A` - Main background color
- **Intelligent Cyan**: `#00B4D8` - Primary interactive color
- **Electric Mint**: `#3EE6B0` - Secondary/accent color
- **Warm Amber**: `#FFB703` - Tertiary/highlight color
- **Text Gray**: `#6B7C85` - Body text color
- **Dark Accent**: `#123530` - Button/badge background

### Typography
- **Heading Font**: Montserrat (Medium weight)
- **Body Font**: Inter (Regular and Medium weights)

### Spacing
- Component gaps: 24px (between timeline and content)
- Icon size: 48px circular containers
- Badge padding: 12px horizontal, 4px vertical
- Section padding: 80px vertical (py-20)

## Core Components

### 1. Heading Component
```tsx
<Heading level={1|2|3} color="white|dark">
  Title Text
</Heading>
```

**Specifications**:
- Level 1: 48px, line-height 48px
- Level 2: 40px, line-height 48px  
- Level 3: 20px, line-height 28px
- Font: Montserrat Medium

### 2. Paragraph Component
```tsx
<Paragraph size="small|medium|large" color="gray|white">
  Body text
</Paragraph>
```

**Specifications**:
- Small: 14px, line-height 20px
- Medium: 16px, line-height 26px
- Large: 18px, line-height 29.25px
- Font: Inter Regular

### 3. Badge Component
```tsx
<Badge variant="planned|development|coming|roadmap">
  Badge Text
</Badge>
```

**Variants**:
- `planned`: Green background (#3EE6B0), dark text (#123530)
- `development`: Transparent cyan with border, cyan text
- `coming`: Transparent mint with border, mint text
- `roadmap`: Gradient background with border, white text

**Specifications**:
- Font: Inter Medium
- Size: 12px, uppercase, tracking 0.35px
- Padding: 12px horizontal, 4px vertical
- Border radius: Full rounded

### 4. IconContainer Component
```tsx
<IconContainer color="cyan|mint|amber|dark|gray" size="small|medium">
  <Icon />
</IconContainer>
```

**Specifications**:
- Size: 48x48px circular
- Border: 2px solid (color variant)
- Background: White
- Shadow: `0px 4px 6px rgba(0,0,0,0.1)`

### 5. TimelineDot Component
```tsx
<TimelineDot color="cyan|mint|amber|white" quarter="Q3 2026" />
```

**Specifications**:
- Dot size: 6px circular
- Gap: 8px between dot and text
- Text: 14px, gray color

### 6. TimelineConnector Component
```tsx
<TimelineConnector color="cyan|mint|amber|dark|gray" />
```

**Specifications**:
- Width: 2px
- Height: Flexible (flex-1)
- Opacity: 19% of base color

### 7. FeatureCard Component
```tsx
<FeatureCard
  icon={<Icon />}
  iconColor="cyan"
  title="Feature Title"
  badge={<Badge />}
  description="Feature description"
  timeline="Q3 2026"
  timelineColor="cyan"
  connectorColor="cyan"
/>
```

**Layout**:
- Flex horizontal layout
- Icon/timeline column: 48px width
- Content column: Flexible width
- Gap: 24px between columns
- Vertical spacing: 8px between content items

### 8. Button Component
```tsx
<Button variant="primary|secondary" size="medium|large">
  Button Text
</Button>
```

**Variants**:
- `primary`: Dark green background (#123530), white text
- `secondary`: Transparent, white border (2px), white text

**Sizes**:
- Medium: px-6 py-3, 14px text
- Large: px-8 py-4, 16px text

### 9. SectionContainer Component
```tsx
<SectionContainer background="dark|light|white">
  <Content />
</SectionContainer>
```

**Specifications**:
- Max width: 1024px centered
- Padding: 80px vertical, 24px horizontal
- Background variants: dark (#0B1F2A), light (#F4F7F8), white

## Page Sections

### Navigation
- Fixed position, backdrop blur
- Logo: PlotSync AI with MapPin icon
- Links: Home, Features, Knowledge Hub, Developers, Learn
- CTA: Green button "Get Started"
- Background: Dark (#0B1F2A)

### Hero Section
- Two column layout (text + illustration)
- Large heading: "WORK SMARTER, FASTER" (56px uppercase)
- Subheading: 18px, gray color
- Two CTAs: Primary (Book a Demo) + Secondary (Watch Overview)
- Illustration: House with organic blob background

### Features Section
- Dark background (#0B1F2A)
- Centered header with badge "Product Roadmap"
- Feature cards in vertical list
- Each feature has: Icon, Title, Badge, Description, Timeline
- Timeline connectors between features

### CTA Section
- White background
- Bordered container with rounded corners
- Centered content: Heading + Description + Button
- Max width: 700px for heading, 650px for description

### Newsletter Section
- Dark background (#0B1F2A)
- Email input + Subscribe button
- Input: 10% white opacity, 20% border opacity
- Button: Mint green (#3EE6B0)
- Privacy note below

### Footer
- 5 column grid layout
- Columns: Brand, Product, Knowledge Hub, Resources, Company
- Bottom bar: Copyright, Social icons, Legal links
- Dark background with subtle border-top

## Implementation Guidelines

### Consistency Rules
1. **Always use** the component library instead of custom implementations
2. **Font sizes** must match specifications exactly
3. **Spacing** should follow 8px grid system
4. **Colors** must use exact hex values from design tokens
5. **Border radius** for buttons/badges: Full rounded (9999px)

### Responsive Behavior
- Desktop: Full multi-column layouts
- Tablet: Stack to 2 columns where appropriate
- Mobile: Single column, maintain spacing ratios

### Animation Standards
- **Transitions**: 300ms duration, ease-in-out
- **Hover states**: Scale 1.05 or color change
- **Focus states**: Border color change to accent color
- **No auto-animations**: Only user-triggered interactions

### Accessibility
- All interactive elements have hover/focus states
- Color contrast ratios meet WCAG AA standards
- Icon-only buttons include sr-only labels
- Form inputs have proper labels

## Usage Example

```tsx
import { 
  Heading, 
  Paragraph, 
  Badge, 
  FeatureCard,
  Button,
  SectionContainer
} from './ui-library';

function MySection() {
  return (
    <SectionContainer background="dark">
      <Badge variant="roadmap">Product Roadmap</Badge>
      
      <Heading level={2} color="white">
        Section Title
      </Heading>

      <Paragraph size="large" color="gray">
        Section description text
      </Paragraph>

      <FeatureCard
        icon={<Icon />}
        iconColor="cyan"
        title="Feature Name"
        badge={<Badge variant="development">In Development</Badge>}
        description="Feature description"
        timeline="Q3 2026"
        timelineColor="cyan"
        connectorColor="cyan"
      />

      <Button variant="primary" size="large">
        Call to Action
      </Button>
    </SectionContainer>
  );
}
```

## File Structure

```
/src/app/components/home-2/
  ├── ui-library.tsx           # Core component library
  ├── home2-navigation.tsx     # Navigation component
  ├── home2-hero.tsx           # Hero section
  ├── home2-features.tsx       # Features section
  ├── home2-cta.tsx            # CTA section
  ├── home2-newsletter.tsx     # Newsletter section
  └── home2-footer.tsx         # Footer component

/src/app/pages/
  └── home-2-page.tsx          # Main page assembly
```

## Component Export

All components are exported from `ui-library.tsx` and can be imported as needed:

```tsx
import {
  Heading,
  Paragraph,
  Badge,
  IconContainer,
  TimelineDot,
  TimelineConnector,
  FeatureCard,
  Button,
  SectionContainer
} from '@/components/home-2/ui-library';
```

## Maintenance Notes

- **Do not modify** core component API without updating all usage instances
- **Test** all components in isolation before integrating
- **Document** any new variants or props added to components
- **Maintain** design token consistency across all components
- **Version** component library for breaking changes

---

This component library is designed to be the foundation for PlotSync's design system and can be extended to other pages and features while maintaining visual and functional consistency.
