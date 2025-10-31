import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './schemas/course.schema';
import { Model } from 'mongoose';

@Injectable()
export class CourseService {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) {}
  async create(createCourseDto: CreateCourseDto) {
    try {
      const checkCourse = await this.courseModel.findOne({
        name: createCourseDto.name,
      });
      if(checkCourse){
        throw new ConflictException('Course name already exists');
      }
      return await this.courseModel.create(createCourseDto);
    } catch (err: unknown) {
      const e = err as { code?: number };
      const Duplicate_key_code = 11000;

      if (e.code === Duplicate_key_code) {
        throw new ConflictException('level already exists');
      }
      throw err;
    }
  }

  async findAll() {
    try {
      return await this.courseModel.find({});
    } catch (err: unknown) {
      throw err;
    }
  }

  async findOne(id: string) {
    try {
      return await this.courseModel.findById(id);
    } catch (err: unknown) {
      throw err;
    }
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    return await this.courseModel.findByIdAndUpdate(id, updateCourseDto, { new: true });
  }

  async remove(id: string) {
    return await this.courseModel.findByIdAndDelete(id);
  }
}
