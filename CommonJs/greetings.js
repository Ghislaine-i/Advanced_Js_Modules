export function sayHello(name,time){

        if(time < 12){
            return `Good morning ${name}, It is ${time}:00 a.m`;

        }
        else if(time < 18){
        return `Good afternoon ${name}, It is ${time}:00 p.m`;
        }
        else {
        return `Good evening ${name}, It is ${time}:00 p.m`;}
    }
    console.log (sayHello("Ghyssy",19))
