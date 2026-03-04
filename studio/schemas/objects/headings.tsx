export const h1Render = (props: any) => (
  <h1 style={{fontSize: '96px', fontWeight: 500, lineHeight: '100%'}}>{props.children}</h1>
)
export const h2Render = (props: any) => (
  <h2 style={{fontSize: '72px', fontWeight: 500, lineHeight: '100%'}}>{props.children}</h2>
)
export const h3Render = (props: any) => (
  <h3 style={{fontSize: '64px', fontWeight: 500, lineHeight: '100%'}}>{props.children}</h3>
)
export const h4Render = (props: any) => (
  <h4 style={{fontSize: '48px', fontWeight: 500, lineHeight: '100%'}}>{props.children}</h4>
)
export const h5Render = (props: any) => (
  <h5 style={{fontSize: '40px', lineHeight: '100%'}}>{props.children}</h5>
)
export const h6Render = (props: any) => (
  <h6 style={{fontSize: '32px', fontWeight: 500, lineHeight: '100%'}}>{props.children}</h6>
)

export const paragraphLargeRender = (props: any) => (
  <p style={{fontSize: '21px', lineHeight: '140%'}}>{props.children}</p>
)
export const paragraphMediumRender = (props: any) => (
  <p style={{fontSize: '18px', lineHeight: '120%'}}>{props.children}</p>
)
export const paragraphSmallRender = (props: any) => (
  <p style={{fontSize: '16px', lineHeight: '120%'}}>{props.children}</p>
)
export const subheadlineLargeRender = (props: any) => (
  <p style={{fontSize: '21px', fontWeight: 500, lineHeight: '120%'}}>{props.children}</p>
)
export const subheadlineMediumRender = (props: any) => (
  <p style={{fontSize: '18px', fontWeight: 500, lineHeight: '140%'}}>{props.children}</p>
)
export const subheadlineSmallRender = (props: any) => (
  <p style={{fontSize: '16px', fontWeight: 500, lineHeight: '140%'}}>{props.children}</p>
)

export const superscriptRender = (props: any) => <sup>{props.children} </sup>
export const Color = ({colorScheme, children}: any) => {
  if (!colorScheme) return children
  return <span>{children}</span>
}
