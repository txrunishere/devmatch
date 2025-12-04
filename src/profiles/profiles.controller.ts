import {
  Controller,
  Get,
  Param,
  Post,
  Query,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller({ path: 'profiles' })
export class ProfilesController {
  /**
   * GET /profiles
   * Get all Profiles
   */
  @Get()
  getProfiles(@Query() query: { location: string; age: string }) {
    return query || {};
  }

  /**
   * GET /profiles/:id
   * Get single Profile
   */
  @Get(':id')
  getProfile(@Param() param: { id: string }) {
    return { id: param.id };
  }

  /**
   * POST /profiles
   * Create new profile
   */
  @Post()
  createProfile(@Body() createProfileDto: CreateProfileDto) {
    return {
      ...createProfileDto,
    };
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
    return {
      id,
      ...updateProfileDto,
    };
  }

  /**
   * DELETE /profiles/:id
   * Delete given id profile
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteProfile(@Param('id') id: string) {
    return {
      id,
      message: 'Profile Deleted!',
    };
  }
}
