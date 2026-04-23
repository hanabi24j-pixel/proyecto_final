import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EncomiendaService } from './encomienda.service';
import { Encomienda } from './entities/encomienda.entity';
import { DetalleEncomienda } from './entities/detalle-encomienda.entity';
import { Seguro } from './entities/seguro.entity';
import { TipoPaquete } from '../seed/entities/tipo-paquete.entity';
import { Cliente } from '../cliente/entities/cliente.entity';

describe('EncomiendaService', () => {
  let service: EncomiendaService;

  const mockEncomiendaRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  const mockDetalleRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
  };

  const mockSeguroRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };

  const mockTipoPaqueteRepository = {
    findOne: jest.fn(),
  };

  const mockClienteRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EncomiendaService,
        { provide: getRepositoryToken(Encomienda), useValue: mockEncomiendaRepository },
        { provide: getRepositoryToken(DetalleEncomienda), useValue: mockDetalleRepository },
        { provide: getRepositoryToken(Seguro), useValue: mockSeguroRepository },
        { provide: getRepositoryToken(TipoPaquete), useValue: mockTipoPaqueteRepository },
        { provide: getRepositoryToken(Cliente), useValue: mockClienteRepository },
      ],
    }).compile();

    service = module.get<EncomiendaService>(EncomiendaService);
    jest.clearAllMocks();
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('debe crear una encomienda', async () => {
      const dto = { codigo: 'ENC001', remitenteId: 1, destinatarioId: 2 as any };
      const encomienda = { id: 1, ...dto };
      mockClienteRepository.findOne.mockResolvedValue({ id: 1 });
      mockEncomiendaRepository.findOne.mockResolvedValue(null);
      mockEncomiendaRepository.create.mockReturnValue(encomienda);
      mockEncomiendaRepository.save.mockResolvedValue(encomienda);

      const result = await service.create(dto as any);

      expect(result).toEqual(encomienda);
    });
  });

  describe('findAll', () => {
    it('debe retornar todas las encomiendas', async () => {
      const encomiendas = [{ id: 1 }];
      mockEncomiendaRepository.find.mockResolvedValue(encomiendas);

      const result = await service.findAll();

      expect(result).toEqual(encomiendas);
    });
  });

  describe('findOne', () => {
    it('debe retornar una encomienda por ID', async () => {
      const encomienda = { id: 1 };
      mockEncomiendaRepository.findOne.mockResolvedValue(encomienda);

      const result = await service.findOne(1);

      expect(result).toEqual(encomienda);
    });
  });
});