import {animais} from './animais';
import {parseListaBrinquedos, parseAnimaisOrdem, temDuplicata, todosAnimaisValidos, checaOrdem} from './validador';


class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = parseListaBrinquedos(brinquedosPessoa1);
    const pessoa2 = parseListaBrinquedos(brinquedosPessoa2);
    const animaisOrdem = parseAnimaisOrdem(ordemAnimais);

    if(!todosAnimaisValidos(animaisOrdem)){
      return {erro: 'Animal inválido', lista: null};
    }

    if (temDuplicata(pessoa1) || temDuplicata(pessoa2)) {
      return { erro: 'Brinquedo inválido', lista: null };
    }

    const resultado = [];
    const contadorPessoas = {pessoa1: 0, pessoa2: 0};

    for(const nomeAnimal of animaisOrdem){
      const animal = animais.find(a => a.nome === nomeAnimal);
      if(!animal){
        return {erro: 'Animal inválido', lista: null}
      }

      const pode1 = checaOrdem(pessoa1, animal.brinquedos, animais.especie);
      const pode2 = checaOrdem(pessoa2, animal.brinquedos, animais.especie);

      let dono = 'abrigo';
     
      if(pode1 && !pode2 && contadorPessoas.pessoa1 < 3){
        dono = 'pessoa 1';
        contadorPessoas.pessoa1++;
      } else if(!pode1 && pode2 && contadorPessoas.pessoa2 < 3){
        dono = 'pessoa 2';
        contadorPessoas.pessoa2++;
      }
      resultado.push(`${nomeAnimal} - ${dono}`)
    }

    resultado.sort();

    return {lista: resultado, erro: null};
  }
}

export { AbrigoAnimais as AbrigoAnimais };