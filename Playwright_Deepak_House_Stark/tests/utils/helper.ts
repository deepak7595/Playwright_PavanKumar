// functions

export function randomEmailGenerator(baseEmail: string): string{

    //const [name, domain] = baseEmail.split('@');

    // can be written in any of the format
    const part = baseEmail.split('@');
    const name = part[0];
    const domain = part[1];


return `${name}+${Date.now()}+${domain}`;

}