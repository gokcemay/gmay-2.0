/** Folder-style address of the unlisted lab results page, with or without the trailing slash. */
export function isUnlistedLabResults(request: Request): boolean {
  const { pathname } = new URL(request.url);
  return (pathname === '/ms-lab-a-7k3q/' || pathname === '/ms-lab-a-7k3q') &&
    (request.method === 'GET' || request.method === 'HEAD');
}
