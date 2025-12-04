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
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesSercice } from './profiles.service';

@Controller({ path: 'profiles' })
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesSercice) {}

  /**
   * GET /profiles
   * Get all Profiles
   */
  @Get()
  getProfiles() {
    return this.profilesService.getAllProfiles();
  }

  /**
   * GET /profiles/:id
   * Get single Profile
   */
  @Get(':id')
  getProfile(@Param() param: { id: string }) {
    return this.profilesService.getProfileById(param.id);
  }

  /**
   * POST /profiles
   * Create new profile
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  createProfile(@Body() createProfileDto: CreateProfileDto) {
    return this.profilesService.createProfile(createProfileDto);
  }

  /**
   * PUT /profiles/:id
   * Update given id profile
   */
  @Put(':id')
  updateProfile(
    @Body() updateProfileDto: UpdateProfileDto,
    @Param('id') id: string,
  ) {
    return this.profilesService.updateProfile(updateProfileDto, id);
  }

  /**
   * DELETE /profiles/:id
   * Delete given id profile
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteProfile(@Param('id') id: string): void {
    return this.profilesService.removeProfile(id);
  }
}
