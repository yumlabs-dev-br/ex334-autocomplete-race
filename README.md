# Corrigir Race Condition em Busca com Autocomplete

## Objetivo

Autocomplete que às vezes mostra resultado de query antiga: usuário digita 'jo', depois 'joa', mas a resposta de 'joa' chega antes de 'jo' e é sobrescrita. Corrija com AbortController.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
