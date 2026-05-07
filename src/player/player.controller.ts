import { Controller, Get, Param } from '@nestjs/common';
import { PlayerService } from './player.service';
import { Player } from 'src/schema/player.schema';

@Controller('player')
export class PlayerController {
  constructor(private playerService: PlayerService) {}

  @Get('all')
  async getAllPlayers(): Promise<Player[]> {
    return this.playerService.findAll();
  }

  @Get(':id')
  async getPlayerById(@Param('id') id: string): Promise<Player> {
    return this.playerService.findOne(id);
  }
}
