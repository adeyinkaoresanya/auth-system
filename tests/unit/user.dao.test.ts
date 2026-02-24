// tests/unit/user.dao.spec.ts
import { UserDAO } from '../../src/data/';
import { User } from '../../src/data';



describe('UserDAO', () => {
  let userDAO: UserDAO;

  beforeEach(() => {
    userDAO = new UserDAO();
    jest.clearAllMocks();
  });

  it('should create a user', async () => {
    const email = 'test@example.com';
    const password = 'hashedPassword';

    const fakeUser = { id: 1, email, password };

    // Mock Sequelize Model.create
    jest.spyOn(User, 'create').mockResolvedValue(fakeUser as any);

    const result = await userDAO.createUser(email, password);

    expect(User.create).toHaveBeenCalledWith({ email, password });
    expect(result).toEqual(fakeUser);
  });

  it('should find user by email', async () => {
    const email = 'test@example.com';
    const fakeUser = { id: 1, email };

    jest.spyOn(User, 'findOne').mockResolvedValue(fakeUser as any);

    const result = await userDAO.findByEmail(email);

    expect(User.findOne).toHaveBeenCalledWith({ where: { email } });
    expect(result).toEqual(fakeUser);
  });

  it('should find user by id', async () => {
    const fakeUser = { id: 1, email: 'test@example.com' };

    jest.spyOn(User, 'findByPk').mockResolvedValue(fakeUser as any);

    const result = await userDAO.findById(1);

    expect(User.findByPk).toHaveBeenCalledWith(1);
    expect(result).toEqual(fakeUser);
  });
});