import {AiOutlineFontColors, AiOutlineLink} from 'react-icons/ai'
import {CgNotes} from 'react-icons/cg'
import {BlockquoteIcon, TextIcon} from '@sanity/icons'
import {RiH1, RiH2, RiH3, RiH4, RiH5, RiH6} from 'react-icons/ri'
import {
  Color,
  h1Render,
  h2Render,
  h3Render,
  h4Render,
  h5Render,
  h6Render,
  paragraphLargeRender,
  paragraphMediumRender,
  paragraphSmallRender,
  subheadlineLargeRender,
  subheadlineMediumRender,
  subheadlineSmallRender,
  superscriptRender,
} from './headings'

// --- Internal Support (from across the CMS) ---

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

// --- Composed Objects ---

const headings = [
  {title: 'H1', value: 'h1', component: h1Render, icon: RiH1},
  {title: 'H2', value: 'h2', component: h2Render, icon: RiH2},
  {title: 'H3', value: 'h3', component: h3Render, icon: RiH3},
  {title: 'H4', value: 'h4', component: h4Render, icon: RiH4},
  {title: 'H5', value: 'h5', component: h5Render, icon: RiH5},
  {title: 'H6', value: 'h6', component: h6Render, icon: RiH6},
]

const seoHeadings = [
  {title: 'SEO H1 - Styled H2', value: 'seoh2', component: h2Render, icon: RiH2},
  {title: 'SEO H1 - Styled H3', value: 'seoh3', component: h3Render, icon: RiH3},
  {title: 'SEO H1 - Styled H4', value: 'seoh4', component: h4Render, icon: RiH4},
  {title: 'SEO H1 - Styled H5', value: 'seoh5', component: h5Render, icon: RiH5},
  {title: 'SEO H1 - Styled H6', value: 'seoh6', component: h6Render, icon: RiH6},
  {title: 'SEO H2 - Styled H1', value: 'seoh21', component: h1Render, icon: RiH1},
  {title: 'SEO H2 - Styled H3', value: 'seoh23', component: h3Render, icon: RiH3},
  {title: 'SEO H2 - Styled H4', value: 'seoh24', component: h4Render, icon: RiH4},
  {title: 'SEO H2 - Styled H5', value: 'seoh25', component: h5Render, icon: RiH5},
  {title: 'SEO H2 - Styled H6', value: 'seoh26', component: h6Render, icon: RiH6},
]

const paragraphs = [
  {title: 'ParagraphLarge', value: 'paragraphLarge', component: paragraphLargeRender, icon: TextIcon},
  {title: 'ParagraphMedium', value: 'paragraphMedium', component: paragraphMediumRender, icon: TextIcon},
  {title: 'ParagraphSmall', value: 'paragraphSmall', component: paragraphSmallRender, icon: TextIcon},
]

const subheadlines = [
  {title: 'SubheadlineLarge', value: 'subheadlineLarge', component: subheadlineLargeRender, icon: TextIcon},
  {title: 'SubheadlineMedium', value: 'subheadlineMedium', component: subheadlineMediumRender, icon: TextIcon},
  {title: 'SubheadlineSmall', value: 'subheadlineSmall', component: subheadlineSmallRender, icon: TextIcon},
]

const superscript = [
  {
    title: 'Superscript',
    value: 'sup',
    icon: () => 'x²',
    component: superscriptRender,
  },
]

const ctaAnnotation = {
  title: 'CTA',
  name: 'ctaAnnotation',
  type: 'object',
  icon: AiOutlineLink,
  fields: [
    url,
    openInNewTab,
    altText,
  ],
}

const portableTextBlocks = [
  {type: 'mediaImage', title: 'Image'},
  {type: 'sonosSvg', title: 'SVG'},
  {type: 'valuePropBubble', title: 'Value Prop Bubble'},
  {type: 'sonosVideo', title: 'Video'},
  {type: 'assetDownload', title: 'Asset Download'},
  {type: 'productGridList', name: 'productGridList', title: 'Product Grid List'},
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
        {title: 'Caption', value: 'caption', icon: TextIcon},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italics', value: 'em'},
          ...superscript,
        ],
        annotations: [ctaAnnotation],
      },
    },
  ],
}

export default portableText
