# Especificações de Software

## Personas

### Roberto Soares Santos

<img src="./public/personasImages/persona1.avif" width="150px" style="border-radius:9999px">

- Idade: 76 anos

- Contexto: Roberto se aposentou recentemente e necessita de uma plataforma que ajude ele a agendar consultas sem precisar se locomover.

- Dificuldades: Leitura de letras pequenas e dificuldade de lidar com excesso de informações.

---

### Maria Martins

<img src="./public/personasImages/persona2.avif" width="150px" style="border-radius:9999px">

- Idade: 36 anos

- Contexto: Maria é médica a 5 anos e com o crescimento da concorrência surgiu a necessidade de modernizar sua forma de se comunicar e atrair novos pacientes.

- Dificuldades: Muitos agendamentos de consultas envolvem longas conversas antes de finaliza-los.

## Matriz CSD

### Certezas

- Existem dois tipos de usuário. (Profissional e Paciente)
- O agendamento de consultas permite escolher qual profissional deverá atender o paciente.
- Será necessário armazenar e visualizar todos os marcadores de saúde, mesmo aqueles de dias anteriores.
- Os conteúdos educativos serão disponibilizados apenas após acessar a plaataforma com uma conta autenticada.

### Suposições

- A escolha do tipo de usuário será durante o cadastro.
- Os marcadores de saúde serão: Glicemia, Pressão e Peso.
- O valor, endereço e horário do atendimento deverá ser visível para o paciente e profissional escolhido.
- O paciente poderá agendar e armazenar mais de uma consulta em seu perfil.

### Dúvidas

- É necessário reservar o horário de atendimento antes do paciente marcar a consulta?
- Haverá um aviso caso os marcadores estejam acima ou abaixo do aceitável?
- O profissional deverá fornecer um meio de contato além das outras informações presentes no comprovante de consulta agendada?
- É importante poder alterar o tipo de usuário, de forma opcinal, após criar a conta?

## Requisitos Funcionais e Não Funcionais

- Todos os requisitos desta seção são de <u>**Alta Prioridade.**</u>

### Funcionais

- Login
- Cadastro
- Registro e visualização de Marcadores
- Agendamento de Consultas
- Visualização de Conteúdos Educativos

### Não Funcionais

- Impedir o acesso a páginas posteriores ao Login e Cadastro em caso do usuário não estar autenticado.
- Garantir que os registros de marcadores e consultas se mantenham visíveis apenas para o usuário retentor das informações.
- Garantir a distinção de ferramentas utilizadas por profissionais e pacientes.
- Assegurar a disponibilidade do horário escolhido até a finalização do registro da consulta.
- Manter oculto as páginas de login e registro após a autenticação ser efetuada.

## Diagrama de Caso de Uso

<img src="./public/especificacaoImages/diagrama-caso-de-uso.drawio.png" width="500px">

## Mapa de Navegação

<img src="./public/especificacaoImages/mapa_de_navegacao.png" width="500px">

## Justificativa de Desing

A plataforma tem como fonte principal a "Inter", considerada uma fonte padrão de diversas aplicações, com os seguintes pesos: Semi-Bold, Bold, Extra-Bold. E com escalas acima de 18px ou 14px em caso de negrito, recomendação da W3C. Facilitando a leitura do público idoso durante o uso da plataforma.

A cor principal escolhida foi a azul, (conhecida como blue-500 no Bootstrap 5 UI Kit), reforçando ao usuário que o sistema possui segurança durante toda sua funcionabilidade. Para erros foi escolhido o vermelho e para acertos a cor verde, uso padrão de diversas aplicações, para links foi utilizado o roxo, uso padrão e também uma cor utilizada apenas para está função, facilitando a identificação.

Para todos os botões com sentido menos objetivo existem ícones ao lado, facilitando a identificação e reconhecimento das páginas e funções.

## Diagrama de Classes

<img src="./public/especificacaoImages/diagrama_de_classes.png" width="600px" style="border-radius:10px">

## Diagrama de Entidade e Relacionamento (DER)

<img src="./public/especificacaoImages/der.png" width="600px" style="border-radius:10px">
