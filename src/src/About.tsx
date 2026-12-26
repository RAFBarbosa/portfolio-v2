export function About() {
	return (
		<section id="about" className="mb-16 md:mb-19" aria-label="About me">
			<div className="sticky top-0 z-20 -mx-6 mb-4 w-screen md:w-[115%] bg-neutral-700/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12">
				<h2 className="text-sm font-bold uppercase tracking-widest text-neutral-200">
					About
				</h2>
			</div>
			<div>
				<p className="mb-4">
					I’m a front-end developer who builds websites that are easy
					to use, fast and accessible. I like clean interfaces, and I
					care about the small details that make them feel right.
				</p>
				<p className="mb-4">
					I build websites for sim racing leagues and teams, plus
					small web apps that make everyday work easier. I also
					maintain the WordPress website of PrintForward, Western
					Canada’s print industry association, where I fix problems,
					build custom plugins and improve it step by step. I mostly
					work with React, TypeScript, Tailwind CSS and GraphQL.
				</p>
				<p className="mb-4">
					I also work in printing, and I have a background in civil
					engineering. Both taught me to be precise, solve problems
					and pick up new tools quickly.
				</p>
				<p>
					When I’m not coding, I’m usually sim racing.
				</p>
			</div>
		</section>
	);
}
