import { AiOutlineFontColors, AiOutlineLink } from 'react-icons/ai'
import { CgNotes } from 'react-icons/cg'
import { Color, h1Render, h2Render, h3Render, h4Render, h5Render, h6Render, paragraphLargeRender, paragraphMediumRender, paragraphSmallRender, subheadlineLargeRender, subheadlineMediumRender, subheadlineSmallRender, superscriptRender } from './headings'

// --- Internal Support (from across the CMS) ---

export const colors: Record<string, string> = {
  clearBase: 'transparent',
  clearMain: 'transparent',
  base: '#FFFFFF',
  main: '#000000',
  linen: '#F9F5F1',
  greyLightest: '#F5F5F5',
  greyLighter: '#F4F4F4',
  greyLight: '#E0E0E0',
  greyMediumLight: '#BFBFBF',
  greyMedium: '#737373',
  greyDark: '#333333',
  grayDarkest: '#2E2E2E',
  greenLight: '#cee7b6',
  greenMedium: '#c0fd00',
  greenGray: '#626457',
  greenDark: '#465c35',
  greenDarkest: '#1c5f4a',
  orangeLight: '#fec8a6',
  orangeMedium: '#fb7522',
  orangeDark: '#65303d',
  purpleLight: '#d6c8ff',
  purpleMedium: '#a76fff',
  purpleDark: '#1f355a',
  accentRed: '#de8579',
  accentGold: '#c59c6e',
  coral: '#ec5770',
  cobaltDark: '#1f30ca',
  redDarkest: '#B30911'
}

const modalTrigger = {
  name: 'modalTrigger',
  title: 'Modal trigger',
  description: 'Optional: select a modal to open when CTA is clicked',
  type: 'reference',
  to: [{ type: 'contentModal' }],
  options: {
    filter: 'lang == $lang',
    filterParams: { lang: 'en-us' },
  },
}

const url = {
  title: 'URL',
  name: 'url',
  description: "An internal slug or external URL beginning with 'https'",
  type: 'string',
}

const openInNewTab = {
  title: 'Open in a new tab?',
  name: 'openInNewTab',
  type: 'boolean',
  initialValue: false,
}

const altText = {
  name: 'altText',
  type: 'string',
  title: 'Alt Text',
  description: "Text for the 'aria-label' attribute on the <a> tag or <button> tag for a CTA",
}

const isButton = {
  title: 'Style as Button?',
  name: 'isButton',
  type: 'boolean',
  initialValue: false,
}

const showArrow = {
  title: 'Include Arrow?',
  name: 'showArrow',
  type: 'boolean',
}

const buttonType = {
  title: 'Button type',
  name: 'buttonType',
  type: 'string',
  hidden: ({ parent }: any) => parent?.isButton !== true,
  options: {
    list: [
      { title: 'Primary', value: 'primary' },
      { title: 'Secondary', value: 'secondary' },
      { title: 'Tertiary', value: 'tertiary' },
    ],
    disableLocalization: true,
  },
}

const buttonColor = {
  title: 'Button color',
  name: 'buttonColor',
  type: 'string',
  hidden: ({ parent }: any) => parent?.isButton !== true,
  options: {
    list: [
      { title: 'Dark', value: 'main' },
      { title: 'Light', value: 'base' },
    ],
    disableLocalization: true,
  },
}

const ctaColor = {
  title: 'CTA color',
  name: 'ctaColor',
  type: 'string',
  hidden: ({ parent }: any) => parent?.isButton === true,
  options: {
    list: [
      ...Object.keys(colors).map((color) => ({
        title: `${color} (${colors[color]})`,
        value: color,
      })),
    ],
    disableLocalization: true,
  },
}

const customColor = {
  name: 'customColor',
  title: 'Custom Color',
  type: 'string',
  hidden: ({ parent }: any) => parent?.isButton !== true,
}

const circleAccentColor = {
  name: 'circleAccentColor',
  title: 'Circle Accent Color',
  type: 'string',
  options: {
    list: [
      ...Object.keys(colors).map((color) => ({
        title: color,
        value: colors[color],
      })),
      { title: 'Custom', value: '#d8d8d8' }
    ]
  },
  hidden: ({ parent }: any) => parent.showArrow !== true,
}

// --- Composed Objects ---

const headings = [
  { title: 'H1', value: 'h1', component: h1Render },
  { title: 'H2', value: 'h2', component: h2Render },
  { title: 'H3', value: 'h3', component: h3Render },
  { title: 'H4', value: 'h4', component: h4Render },
  { title: 'H5', value: 'h5', component: h5Render },
  { title: 'H6', value: 'h6', component: h6Render },
]

const seoHeadings = [
  { title: 'SEO H1 - Styled H2', value: 'seoh2', component: h2Render },
  { title: 'SEO H1 - Styled H3', value: 'seoh3', component: h3Render },
  { title: 'SEO H1 - Styled H4', value: 'seoh4', component: h4Render },
  { title: 'SEO H1 - Styled H5', value: 'seoh5', component: h5Render },
  { title: 'SEO H1 - Styled H6', value: 'seoh6', component: h6Render },
  { title: 'SEO H2 - Styled H1', value: 'seoh21', component: h1Render },
  { title: 'SEO H2 - Styled H3', value: 'seoh23', component: h3Render },
  { title: 'SEO H2 - Styled H4', value: 'seoh24', component: h4Render },
  { title: 'SEO H2 - Styled H5', value: 'seoh25', component: h5Render },
  { title: 'SEO H2 - Styled H6', value: 'seoh26', component: h6Render },
]

const paragraphs = [
  { title: 'ParagraphLarge', value: 'paragraphLarge', component: paragraphLargeRender },
  { title: 'ParagraphMedium', value: 'paragraphMedium', component: paragraphMediumRender },
  { title: 'ParagraphSmall', value: 'paragraphSmall', component: paragraphSmallRender },
]

const subheadlines = [
  { title: 'SubheadlineLarge', value: 'subheadlineLarge', component: subheadlineLargeRender },
  { title: 'SubheadlineMedium', value: 'subheadlineMedium', component: subheadlineMediumRender },
  { title: 'SubheadlineSmall', value: 'subheadlineSmall', component: subheadlineSmallRender },
]

const superscript = [
  {
    title: 'Superscript',
    value: 'sup',
    icon: () => 'x²',
    component: superscriptRender,
  }
]

const colorAnnotation = {
  title: 'Color',
  name: 'colorAnnotation',
  type: 'object',
  icon: AiOutlineFontColors,
  fields: [
    {
      name: 'color',
      type: 'string',
      title: 'Color',
      options: {
        list: [
          ...Object.keys(colors).map((color: string) => ({
            title: `${color} (${colors[color]})`,
            value: color,
          })),
        ],
      },
    },
  ],
  component: Color,
}

const ctaAnnotation = {
  title: 'CTA',
  name: 'ctaAnnotation',
  type: 'object',
  icon: AiOutlineLink,
  fields: [
    url,
    openInNewTab,
    // modalTrigger,
    isButton,
    showArrow,
    altText,
    buttonType,
    ctaColor,
    buttonColor,
    circleAccentColor,
    customColor
  ],
}

const footnoteAnnotation = {
  title: 'Footnote',
  name: 'footnoteAnnotation',
  type: 'object',
  fields: [
    {
      name: 'footnoteRef',
      title: 'Footnote',
      type: 'reference',
      to: { type: 'footnote' },
      validation: (Rule: any) => Rule.required(),
      options: {
        filter: 'lang == $lang',
        filterParams: { lang: 'en-us' },
      },
    },
  ],
  icon: CgNotes,
}

const portableTextBlocks = [
  { type: 'mediaImage', title: 'Image' },
  { type: 'sonosSvg', title: 'SVG' },
  { type: 'valuePropBubble', title: 'Value Prop Bubble' },
  { type: 'sonosVideo', title: 'Video' },
  { type: 'assetDownload', title: 'Asset Download' },
  { type: 'productGridList', name: 'productGridList', title: 'Product Grid List' },
]

// --- Main Schema ---

const portableText = {
  title: 'WWW Portable Text',
  name: 'wwwPortableText',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [
        ...headings,
        ...seoHeadings,
        ...subheadlines,
        ...paragraphs,
        { title: 'Caption', value: 'caption' },
        { title: 'Text Bubble', value: 'textBubble' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italics', value: 'em' },
          ...superscript,
        ],
        annotations: [ctaAnnotation, colorAnnotation],
      },
      // of: [
      //   { type: 'newLine', name: 'newLine', title: 'Line break (newline)' },
      //   { type: 'sonosSvg', name: 'inlineSvg', title: 'Inline SVG' },
      //   { type: 'iconTextBlock', name: 'iconTextBlock', title: 'Icon Text Block - DO NOT USE if content must be localized' },
      // ],
    },
    // ...portableTextBlocks,
  ],
}

export default portableText
