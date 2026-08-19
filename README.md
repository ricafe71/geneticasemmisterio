# Genética sem Mistério

Site educativo estático sobre genética e exames nutrigenéticos.

**Domínio:** [geneticasemmisterio.com.br](https://geneticasemmisterio.com.br)

## Hospedagem

Este site é hospedado via [GitHub Pages](https://pages.github.com/).

## DNS (Registro.br)

No Registro.br **não use `@`**. O domínio raiz (apex) é configurado com o campo **subdomínio vazio**.

1. Login em https://registro.br → domínio `geneticasemmisterio.com.br`
2. **Utilizar os servidores do Registro.br** → Salvar e **Editar zona**
3. **Modo avançado** → adicionar os registros abaixo

| Tipo  | Subdomínio (deixe vazio para raiz) | Dados / Valor |
|-------|-------------------------------------|---------------|
| A     | *(vazio)*                          | 185.199.108.153 |
| A     | *(vazio)*                          | 185.199.109.153 |
| A     | *(vazio)*                          | 185.199.110.153 |
| A     | *(vazio)*                          | 185.199.111.153 |
| CNAME | www                                 | geneticasemmisterio.com.br |

Crie **4 registros A separados** (um IP por registro). Para `www`, use CNAME apontando ao domínio raiz (não `ricafe71.github.io`).

Após propagar o DNS, ative **Enforce HTTPS** em Settings → Pages do repositório no GitHub.
