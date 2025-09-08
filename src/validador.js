import {animais} from './animais'

export function parseListaBrinquedos(listaBrinquedos){
    if(!listaBrinquedos || typeof listaBrinquedos !== 'string') {
        return [];
    }
    return listaBrinquedos.split(',').map(s => s.trim().toUpperCase()).filter(s => s.length > 0);
}

export function parseAnimaisOrdem(listaAnimais){
    if(!listaAnimais || typeof listaAnimais !== 'string') {
        return [];
    }
    return listaAnimais.split(',').map(s => s.trim()).filter(s => s.length > 0);
}

export function temDuplicata(array){
    return array.some((item, index) => array.indexOf(item) !== index);
}

export function todosAnimaisValidos(animaisOrdem){
    return animaisOrdem.every(nome => animais.some(animal => animal.nome === nome));
}

export function checaOrdem(listaBrinquedosPessoa, listaBrinquedosAnimal, especie) {
    if (!Array.isArray(listaBrinquedosPessoa) || !Array.isArray(listaBrinquedosAnimal)) {
        return false;
    }
    if(especie === 'gato'){
        let contIndexPessoa = 0;
        for(let i = 0; i < listaBrinquedosAnimal.length; i++){
            while(contIndexPessoa < listaBrinquedosPessoa.length && (listaBrinquedosPessoa[contIndexPessoa] !== listaBrinquedosAnimal[i])){
                contIndexPessoa++;
            }
            if(contIndexPessoa >= listaBrinquedosPessoa.length){
                return false;
            }
            contIndexPessoa++;
        }
        return true
    } else{
        let contAnimal = 0;
        for (let b of listaBrinquedosPessoa){
            if(b === listaBrinquedosAnimal[contAnimal]) {
                contAnimal++;
            }
            if(contAnimal === listaBrinquedosAnimal.length){
                return true;
            }
        }
        return false;
    }
}