import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Player } from 'src/schema/player.schema';

@Injectable()
export class PlayerService {
  constructor(
    @InjectModel(Player.name)
    private playerModel: Model<Player>,
  ) {}

  async findAll(): Promise<Player[]> {
    return this.playerModel.aggregate([
      {
        $lookup: {
          from: 'nationalities',
          localField: 'nationality',
          foreignField: '_id',
          as: 'nationality',
        },
      },
      { $unwind: { path: '$nationality', preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: 'stats',
          localField: '_id', 
          foreignField: 'player',
          as: 'stats',
        },
      },
      { $unwind: { path: '$stats', preserveNullAndEmptyArrays: true } },
    ]).exec();
  }

  async findOne(id: string): Promise<Player> {
    const player = await this.playerModel
      .findById(id)
      .populate('nationality')
      .populate('stat')
      .exec();

    if (!player) {
      throw new NotFoundException(`Joueur avec l'ID ${id} introuvable`);
    }
    return player;
  }
}
