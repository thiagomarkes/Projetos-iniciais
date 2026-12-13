-- Execute depois do 01-schema.sql
insert into public.settings (id, data) values (1, '{"company_name":"ECTEC Climatização","logo_url":"","owner_name":"Equipe ECTEC","owner_photo_url":"","phone":"(84) 98709-3354","whatsapp":"(84) 98709-3354","email":"brunoeverton773@gmail.com","address":"Rua Antonio Marcon, 300 A, Santos Dumont - CEP 59575-000","city":"Extremoz","state":"RN","hours":"Segunda a sexta, 8h às 18h\nSábado, 8h às 12h","service_area":"Extremoz e região","map_query":"","google_url":"https://share.google/GtWOhcEaoNbA04xfu","hero_title":"Conforto térmico, qualidade e confiança em cada instalação","hero_text":"Instalação, manutenção e higienização de ar-condicionado para residências e comércios em Extremoz e região.","hero_image_url":"","intro_text":"Cuidamos do seu ar-condicionado do orçamento à entrega: avaliamos o local, explicamos o que precisa ser feito e executamos com capricho.","history_text":"A ECTEC Climatização trabalha com instalação e manutenção de ar-condicionado em Extremoz e região.","owner_text":"Atendimento direto, do primeiro contato à conclusão do serviço.","experience_text":"Instalação, manutenção e higienização de ar-condicionado para residências e comércios.","quality_text":"Trabalhamos seguindo as orientações dos fabricantes e testamos o equipamento antes de finalizar o serviço.","safety_text":"Execução com atenção à segurança elétrica, ao trabalho em altura e à proteção do seu imóvel.","care_text":"Cada ambiente é diferente. Ouvimos a sua necessidade antes de indicar a solução.","satisfaction_text":"Explicamos o que foi feito, orientamos sobre o uso e ficamos à disposição depois do atendimento."}'::jsonb);

insert into public.services (slug, title, icon, summary, description, benefits, sort) values
('instalacao-ar-condicionado-split', 'Instalação de ar-condicionado Split', 'wrench', 'Instalação planejada, com bom acabamento e testes de funcionamento.', 'Avaliamos o ambiente, definimos a posição das unidades, instalamos tubulação, dreno e ligação elétrica, fazemos vácuo no sistema e testamos o equipamento.', 'Melhor desempenho e consumo adequado
Menor risco de vazamento e gotejamento
Acabamento limpo', 1),
('manutencao-preventiva', 'Manutenção preventiva', 'calendar', 'Revisões periódicas para evitar falhas e prolongar a vida útil.', 'Inspeção programada de filtros, serpentinas, dreno, conexões elétricas e desempenho do aparelho.', 'Menos paradas inesperadas
Economia de energia
Maior vida útil', 2),
('manutencao-corretiva', 'Manutenção corretiva', 'tool', 'Conserto de aparelhos que não gelam, pingam, fazem ruído ou não ligam.', 'Localizamos a causa do defeito, apresentamos o orçamento e fazemos o reparo com peças adequadas ao modelo.', 'Reparo na causa do problema
Orçamento antes da execução
Testes após o conserto', 3),
('higienizacao-e-limpeza', 'Higienização e limpeza', 'sparkles', 'Limpeza das unidades para um ar mais saudável e sem mau cheiro.', 'Limpeza de filtros, serpentina, turbina, bandeja e dreno, com produtos apropriados para climatização.', 'Reduz poeira, fungos e odores
Melhora o fluxo de ar
Ajuda a prevenir vazamentos', 4),
('recarga-de-fluido-refrigerante', 'Recarga de fluido refrigerante', 'gauge', 'Somente quando a avaliação técnica indicar a necessidade.', 'Fluido refrigerante não se consome com o uso. Se estiver baixo, procuramos e corrigimos o vazamento antes de fazer a carga na quantidade indicada pelo fabricante.', 'Correção do vazamento antes da carga
Carga na medida correta
Proteção do compressor', 5),
('diagnostico-de-problemas', 'Diagnóstico de problemas', 'search', 'Identificação da causa antes de trocar qualquer peça.', 'Medições elétricas, de pressão e de temperatura para entender o defeito e indicar a solução.', 'Evita trocas desnecessárias
Explicação clara do problema
Base para decidir entre consertar ou trocar', 6),
('desinstalacao-e-reinstalacao', 'Desinstalação e reinstalação', 'move', 'Mudança de endereço ou de cômodo sem perder o equipamento.', 'Recolhimento do fluido, desmontagem cuidadosa e reinstalação no novo local com vácuo e testes.', 'Preserva o equipamento
Transporte com proteções
Instalação testada no novo local', 7),
('sistemas-de-climatizacao', 'Sistemas de climatização', 'wind', 'Manutenção de conjuntos de equipamentos em ambientes maiores.', 'Plano de manutenção para locais com vários aparelhos, com registro das intervenções. Para sistemas sujeitos a PMOC, consulte-nos sobre a exigência e o responsável técnico.', 'Rotina organizada
Histórico por equipamento
Menos interrupções', 8),
('atendimento-residencial-e-comercial', 'Atendimento residencial e comercial', 'building', 'Casas, apartamentos, escritórios, lojas e consultórios.', 'Atendimento ajustado à rotina do cliente, com agendamento e cuidado com o ambiente.', 'Horário combinado
Cuidado com móveis e limpeza
Soluções para cada tipo de espaço', 9);

insert into public.categories (name, sort) values ('Instalação', 1), ('Manutenção', 2), ('Higienização', 3), ('Comercial', 4);
