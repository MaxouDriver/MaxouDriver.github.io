import { About } from './components/About'
import { Contact, Footer } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'
import { useContent } from './content/useContent'

export default function App() {
  const { content: c, status } = useContent()
  const s = c.sections

  return (
    <>
      <Nav name={c.profile.name} hasProjects={c.projects.length > 0} />
      <main>
        <Hero profile={c.profile} />
        <About bio={c.bio} title={s.about} />
        <Experience items={c.experiences} title={s.experience} />
        <Stack groups={c.stack} title={s.stack} />
        {c.projects.length > 0 && <Projects items={c.projects} title={s.projects} />}
        <Education education={c.education} languages={c.languages} interests={c.interests} title={s.education} />
        <Contact profile={c.profile} title={s.contact} text={s.contactText} />
      </main>
      <Footer name={c.profile.name} status={status} />
    </>
  )
}
