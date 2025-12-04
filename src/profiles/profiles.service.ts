import { Injectable } from '@nestjs/common';
import { randomUUID, UUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

type ProfileType = { id: UUID; name: string; description: string };

@Injectable()
export class ProfilesSercice {
  private profiles: Array<ProfileType> = [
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

  getAllProfiles() {
    return this.profiles;
  }

  getProfileById(id: string) {
    return this.profiles.find((profile) => profile.id === id) || [];
  }

  createProfile(createProfileDto: CreateProfileDto) {
    if (!createProfileDto.name || !createProfileDto.description) {
      return {
        error: 'Name and Description fields are required!!',
      };
    }

    const profile: ProfileType = {
      id: randomUUID(),
      ...createProfileDto,
    };

    this.profiles.push(profile);

    return profile;
  }

  updateProfile(updateProfileDto: UpdateProfileDto, id: string) {
    const profile = this.profiles.find((profile) => profile.id === id);

    if (profile) {
      profile.name = updateProfileDto.name;
      profile.description = updateProfileDto.description;
    }

    return profile || {};
  }

  removeProfile(id: string) {
    let profileIndex = this.profiles.findIndex((profile) => profile.id === id);
    if (profileIndex !== -1) this.profiles.splice(profileIndex, 1);

    // this.profiles = this.profiles.filter((profile) => profile.id !== id);
  }
}
