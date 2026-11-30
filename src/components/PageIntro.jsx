function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="page-intro container">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="page-intro__text">{children}</p>}
    </section>
  )
}

export default PageIntro