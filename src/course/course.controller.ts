import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from 'src/user/user.types';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  async create(@Body() createCourseDto: CreateCourseDto) {
    const saveD = await this.courseService.create(createCourseDto);
    return {
      message: 'Course created successfully',
      data: saveD,
    };
  }

  @Get()
  @UseGuards(AuthGuard)
  @Roles(Role.Admin)
  async findAll() {
    const getD = await this.courseService.findAll();
    return {
      message: 'All courses data',
      data: getD,
    };
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @Roles(Role.Admin)
  async findOne(@Param('id') id: string) {
    const getD = await this.courseService.findOne(id);
    return {
      message: 'Course data',
      data: getD,
    };
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @Roles(Role.Admin)
  async update(
    @Param('id') id: string,
    @Body() updateCourseDto: UpdateCourseDto,
  ) {
    const getD = await this.courseService.update(id, updateCourseDto);
    return {
      message: 'Course updated successfully',
      data: getD,
    };
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @Roles(Role.Admin)
  async remove(@Param('id') id: string) {
    const getD = await this.courseService.remove(id);
    return {
      message: 'Course deleted successfully',
      data: getD,
    };
  }
}
