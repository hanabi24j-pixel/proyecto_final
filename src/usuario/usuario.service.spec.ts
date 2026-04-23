import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuarioService } from './usuario.service';
import { Usuario } from './entities/usuario.entity';

describe('UsuarioService', () => {
  let service: UsuarioService;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuarioService,
        { provide: getRepositoryToken(Usuario), useValue: mockRepository },
      ],
    }).compile();

    service = module.get<UsuarioService>(UsuarioService);
    jest.clearAllMocks();
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('debe retornar todos los usuarios', async () => {
      const usuarios = [{ id: 1, nombre_usuario: 'admin' }];
      mockRepository.find.mockResolvedValue(usuarios);

      const result = await service.findAll();

      expect(result).toEqual(usuarios);
    });
  });

  describe('findOne', () => {
    it('debe retornar un usuario por ID', async () => {
      const usuario = { id: 1, nombre_usuario: 'admin' };
      mockRepository.findOne.mockResolvedValue(usuario);

      const result = await service.findOne(1);

      expect(result).toEqual(usuario);
    });
  });

  describe('create', () => {
    it('debe crear un usuario', async () => {
      const dto = { nombre_usuario: 'test', password: '123' };
      const usuario = { id: 1, nombre_usuario: 'test' };
      mockRepository.findOne.mockResolvedValue(null);
      mockRepository.create.mockReturnValue(usuario);
      mockRepository.save.mockResolvedValue(usuario);

      const result = await service.create(dto as any);

      expect(result).toHaveProperty('id');
    });
  });

  describe('update', () => {
    it('debe actualizar un usuario', async () => {
      const updateDto = { nombre_usuario: 'newuser' };
      const usuario = { id: 1, nombre_usuario: 'newuser' };
      mockRepository.findOne.mockResolvedValue(usuario);
      mockRepository.save.mockResolvedValue(usuario);

      const result = await service.update(1, updateDto as any);

      expect(result.nombre_usuario).toBe('newuser');
    });
  });

  describe('remove', () => {
    it('debe eliminar un usuario', async () => {
      const usuario = { id: 1, nombre_usuario: 'admin' };
      mockRepository.findOne.mockResolvedValue(usuario);
      mockRepository.remove.mockResolvedValue(usuario);

      await service.remove(1);

      expect(mockRepository.remove).toHaveBeenCalledWith(usuario);
    });
  });
});