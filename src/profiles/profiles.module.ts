import { Module } from '@nestjs/common';
import { ProfilesController } from './profiles.controller';
import { ProfilesSercice } from './profiles.service';

@Module({
  controllers: [ProfilesController],
  providers: [ProfilesSercice],
})
export class ProfilesModule {}
