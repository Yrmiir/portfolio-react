function getTagModifier(tag) {
    return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export default function ProjectCard({
    image,
    imageAlt,
    tags,
    title,
    onOpen,
    ariaLabel,
}) {
    const handleKeyDown = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen()
        }
    }

    return (
        <li
            className="project-card"
            tabIndex={0}
            role="button"
            aria-haspopup="dialog"
            aria-label={ariaLabel}
            onClick={onOpen}
            onKeyDown={handleKeyDown}
        >
            <img className="project-card__image" src={image} alt={imageAlt} loading="lazy" />
            <div className="project-card__meta">
                <ul className="project-card__tags" aria-label="Инструменты проекта">
                    {tags.map((tag) => (
                        <li
                            className={`project-card__tag project-card__tag--${getTagModifier(tag)} text-small`}
                            key={tag}
                        >
                            {tag}
                        </li>
                    ))}
                </ul>
                <h3 className="project-card__title">{title}</h3>
            </div>
        </li>
    )
}
