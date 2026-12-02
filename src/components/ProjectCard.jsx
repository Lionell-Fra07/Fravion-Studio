import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';
export default function ProjectCard({project}){return <article className="project-card"><Link to={`/work/${project.slug}`} className="project-image-link" aria-label={`View ${project.name} project`}><ProjectVisual type={project.art}/><span className="project-image-arrow"><ArrowUpRight/></span></Link><div className="project-card-info"><div><span className="project-type">{project.category} · {project.status}</span><h3>{project.name}</h3></div><Link to={`/work/${project.slug}`} className="text-link">View project <ArrowUpRight size={16}/></Link></div><p className="project-card-description">{project.description}</p></article>}
