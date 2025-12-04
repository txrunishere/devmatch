import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesSercice } from './profiles.service';
import type { UUID } from 'crypto';
import type { TProfile } from './types/profile.type';

@Controller({ path: 'profiles' })
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesSercice) {}

  /**
   * GET /profiles
   * Get all Profiles
   */
  @Get()
  getProfiles(): Array<TProfile> {
    return this.profilesService.getAllProfiles();
  }

  /**
   * GET /profiles/:id
   * Get single Profile
   */
  @Get(':id')
  getProfile(@Param('id', ParseUUIDPipe) id: UUID): TProfile {
    return this.profilesService.getProfileById(id);
  }

  /**
   * POST /profiles
   * Create new profile
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  createProfile(@Body() createProfileDto: CreateProfileDto): TProfile {
    return this.profilesService.createProfile(createProfileDto);
  }

  /**
   * PUT /profiles/:id
   * Update given id profile
   */
  @Put(':id')
  updateProfile(
    @Body() updateProfileDto: UpdateProfileDto,
    @Param('id', ParseUUIDPipe) id: UUID,
  ): TProfile {
    return this.profilesService.updateProfile(updateProfileDto, id);
  }

  /**
   * DELETE /profiles/:id
   * Delete given id profile
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteProfile(@Param('id', ParseUUIDPipe) id: UUID): void {
    return this.profilesService.removeProfile(id);
  }
}
