import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { TProfile } from './types/profile.type';

@Injectable()
export class ProfilesSercice {
  private profiles: Array<TProfile> = [
    {
      id: randomUUID(),
      name: 'Doris Dickens',
      description:
        'Quibusdam eum est reiciendis. Dolorem maxime fugiat mollitia dolores ducimus hic culpa perspiciatis. Quaerat ipsa distinctio et consequuntur rerum enim quis.',
    },
    {
      id: randomUUID(),
      name: 'Wallace Walsh',
      description:
        'Rerum veniam consectetur corrupti. Suscipit officiis nihil quibusdam. Quas blanditiis qui nobis assumenda quia esse. Corporis sint impedit.',
    },
    {
      id: randomUUID(),
      name: 'Mrs. Vickie Krajcik',
      description:
        'Ut aut non deserunt est omnis eveniet. Molestiae debitis quia nihil. Rerum deserunt voluptas cum dolor consequatur mollitia commodi tempora cum. Quia quas beatae architecto molestiae. Omnis deserunt et eligendi rem voluptatem consequatur. Voluptas quibusdam ducimus aut rerum ullam ad quae fugiat.',
    },
  ];

  getAllProfiles(): Array<TProfile> {
    return this.profiles;
  }

  getProfileById(id: string): TProfile {
    const profile = this.profiles.find((profile) => profile.id === id);

    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found!!`);
    }

    return profile;
  }

  createProfile(createProfileDto: CreateProfileDto): TProfile {
    if (!createProfileDto.name || !createProfileDto.description) {
      throw new BadRequestException('Both fields are required!!');
    }

    const profile: TProfile = {
      id: randomUUID(),
      ...createProfileDto,
    };

    this.profiles.push(profile);

    return profile;
  }

  updateProfile(updateProfileDto: UpdateProfileDto, id: string): TProfile {
    const profile = this.profiles.find((profile) => profile.id === id);

    if (!profile)
      throw new NotFoundException(`Profile with ID ${id} not found!!`);

    profile.name = updateProfileDto.name;
    profile.description = updateProfileDto.description;

    return profile;
  }

  removeProfile(id: string): void {
    let profileIndex = this.profiles.findIndex((profile) => profile.id === id);

    if (profileIndex === -1) {
      throw new NotFoundException(`Profile with ID ${id} not found!!`);
    }

    this.profiles.splice(profileIndex, 1);

    // this.profiles = this.profiles.filter((profile) => profile.id !== id);
  }
}
