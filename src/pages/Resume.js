import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

import Education from '../components/Resume/Education';
import Experience from '../components/Resume/Experience';
import Skills from '../components/Resume/Skills';
import Courses from '../components/Resume/Courses';
import References from '../components/Resume/References';

import courses from '../data/resume/courses';
import degrees from '../data/resume/degrees';
import work from '../data/resume/work';
import { skills, categories } from '../data/resume/skills';

// NOTE: sections are displayed in order defined.
const sections = {
  Educación: () => <Education data={degrees} />,
  Experiencia: () => <Experience data={work} />,
  Habilidades: () => <Skills skills={skills} categories={categories} />,
  Cursos: () => <Courses data={courses} />,
  Referencias: () => <References />,
};

const Resume = () => (
  <Main
    title="Resume"
    description="Resumen de Paul Ponce, Aterrizar Global, Ministerio de Turismo del Ecuador, Grupo 360, Desarrollador de software, Ingeniero en desarrollo de software."
  >
    <article className="post" id="resume">
      <header>
        <div className="title">
          <h2>
            <Link to="resume">Resumen</Link>
          </h2>
          <div className="link-container">
            {Object.keys(sections).map((sec) => (
              <h4 key={sec}>
                <a href={`#${sec.toLowerCase()}`}>{sec}</a>
              </h4>
            ))}
          </div>
        </div>
      </header>
      {Object.entries(sections).map(([name, Section]) => (
        <Section key={name} />
      ))}
    </article>
  </Main>
);

export default Resume;
