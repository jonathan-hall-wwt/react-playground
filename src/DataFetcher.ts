export type Person = {
    name: string;
    info: string;
}


function fetchData(): Person[] {
    let data: Person[] = [
        {name: 'Arthur', info: 'King'}, 
        {name: 'Beatrix', info: 'Assassin'},
        {name: 'Carlos', info: 'Comedian'},
        {name: 'David', info: 'Writer'},
        {name: 'Edgar', info: 'Director'},
        {name: 'Felicia', info: 'Escort'},
        {name: 'Gerald', info: 'Lawyer'},
        {name: 'Hector', info: 'Boss'},
        {name: 'Ignatius', info: 'Unemployed'},
        {name: 'Julia', info: 'Chef'}    ]
    return data
}

export default fetchData;