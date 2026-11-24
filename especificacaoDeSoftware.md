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

### Suposições

- A escolha do tipo de usuário será durante o cadastro.
- Os marcadores de saúde serão: Glicemia, Pressão e Peso.
- O valor, endereço e horário do atendimento deverá ser visível para o paciente e profissional escolhido.

### Dúvidas

- É necessário reservar o horário de atendimento antes do paciente marcar a consulta?
- Haverá um aviso caso os marcadores estejam acima ou abaixo do aceitável?
- O profissional deverá fornecer um meio de contato além das outras informações presentes no comprovante de consulta agendada?

## Requisitos Funcionais e Não Funcionais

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
