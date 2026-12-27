import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Social() {
	return (
		<ul className="ml-1 mt-8 flex items-center text-2xl">
			<li className="mr-5 shrink-0">
				<a
					href="https://github.com/RAFBarbosa"
					aria-label="GitHub"
					target="_blank"
					rel="noopener noreferrer"
					className="-m-2.5 block p-2.5 hover:text-brand"
				>
					<FaGithub aria-hidden="true" />
				</a>
			</li>
			<li className="mr-5 shrink-0">
				<a
					href="https://www.linkedin.com/in/raf-barbosa/"
					aria-label="LinkedIn"
					target="_blank"
					rel="noopener noreferrer"
					className="-m-2.5 block p-2.5 hover:text-brand"
				>
					<FaLinkedin aria-hidden="true" />
				</a>
			</li>
		</ul>
	);
}
