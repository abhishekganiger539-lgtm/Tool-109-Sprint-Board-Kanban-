package com.internship.tool.service;

import com.internship.tool.dto.TaskRequestDTO;
import com.internship.tool.dto.TaskResponseDTO;
import org.springframework.data.domain.Page;

import java.util.List;

public interface TaskService {
    TaskResponseDTO createTask(TaskRequestDTO taskRequestDTO);
    Page<TaskResponseDTO> getAllTasks(int page, int size);
    TaskResponseDTO getTaskById(Long id);
    TaskResponseDTO updateTask(Long id, TaskRequestDTO taskRequestDTO);
    void deleteTask(Long id);
}
