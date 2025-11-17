describe('Testes de API - Reqres', () => {
  const baseUrl = 'https://reqres.in/api';

  it('deve listar usuários (GET)', () => {
    cy.request(`${baseUrl}/users?page=2`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.be.an('array');
    });
  });

  it('deve criar usuário (POST)', () => {
    cy.request('POST', `${baseUrl}/users`, {
      name: 'morpheus',
      job: 'leader',
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.name).to.eq('morpheus');
    });
  });
});